using { training.review as db } from '../db/schema';

// Import the external Business Partner API
using { API_BUSINESS_PARTNER as s4 }
    from './external/API_BUSINESS_PARTNER';

// Define the review and approval service
service ReviewService {

    // Enable draft handling for creating and editing reviews
    @odata.draft.enabled
    entity Reviews as projection on db.Reviews actions {

        // Start the review process
        action startReview() returns Reviews;

        // Approve a review with a decision note
        action approve(decisionNote: String(500))
            returns Reviews;

        // Reject a review with a decision note
        action reject(decisionNote: String(500))
            returns Reviews;
    };

    // Expose SAP Business Partner data as read-only
    @readonly
    entity BusinessPartners as projection on s4.A_BusinessPartner {
        key BusinessPartner,
        BusinessPartnerFullName
    };
}

// Prevent direct status editing
annotate ReviewService.Reviews with {
    status @readonly;
};
