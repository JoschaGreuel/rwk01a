// Import the SAP CAP framework
import cds from '@sap/cds';

// Register custom business logic
export default async function (srv) {

    const { SELECT, UPDATE } = cds.ql;
    const Reviews = 'training.review.Reviews';

    // Connect to the external SAP Business Partner API
        const s4 = await cds.connect.to('API_BUSINESS_PARTNER');
    
        // Forward read requests to the external SAP API
        this.on('READ', 'BusinessPartners', req => s4.run(req.query));

    // Ensure new reviews start with PENDING status
    srv.before('CREATE', 'Reviews', req => {

        if (req.data.status != null && req.data.status !== 'PENDING')
            return req.reject(400, 'New reviews must be PENDING');

        req.data.status = 'PENDING';
    });

    // Validate updates and deletions
    srv.before(['UPDATE', 'DELETE'], 'Reviews', async req => {

        // Prevent direct status modification
        if (req.event === 'UPDATE' && Object.hasOwn(req.data, 'status'))
            return req.reject(400, 'Use review workflow actions');

        // Extract the review ID
        const ID = req.params?.[0]?.ID;

        if (!ID)
            return req.reject(400, 'Review ID required');

        // Retrieve the existing review
        const review = await cds.run(
            SELECT.one.from(Reviews).where({ ID })
        );

        if (!review)
            return req.reject(404, 'Review not found');

        // Protect completed reviews
        if (['APPROVED', 'REJECTED'].includes(review.status))
            return req.reject(409, 'Completed reviews cannot be changed');
    });

    // Start a pending review
    srv.on('startReview', 'Reviews',
        req => transition(req, 'PENDING', 'IN_REVIEW'));

    // Approve a review
    srv.on('approve', 'Reviews',
        req => transition(req, 'IN_REVIEW', 'APPROVED'));

    // Reject a review
    srv.on('reject', 'Reviews',
        req => transition(req, 'IN_REVIEW', 'REJECTED'));

    // Reusable workflow transition function
    async function transition(req, expected, next) {

        const ID = req.params?.[0]?.ID;

        if (!ID)
            return req.reject(400, 'Review ID required');

        // Retrieve the current review
        const review = await cds.run(
            SELECT.one.from(Reviews).where({ ID })
        );

        if (!review)
            return req.reject(404, 'Review not found');

        // Validate the current workflow status
        if (review.status !== expected)
            return req.reject(409, `Review must be ${expected}`);

        // Prepare status and audit information
        const changes = {
            status: next,
            modifiedAt: req.timestamp.toISOString(),
            modifiedBy: req.user.id
        };

        // Require a decision note for approval or rejection
        if (next !== 'IN_REVIEW') {

            const note = String(req.data.decisionNote ?? '').trim();

            if (!note)
                return req.reject(400, 'Decision note is required');

            changes.decisionNote = note;
        }

        // Update the review with concurrency protection
        const result = await cds.run(
            UPDATE(Reviews)
                .set(changes)
                .where({ ID, status: expected })
        );

        if (result?.affected === 0 || result === 0)
            return req.reject(409, 'Review status changed');

        // Return the updated review
        return cds.run(
            SELECT.one.from(Reviews).where({ ID })
        );
    }
}