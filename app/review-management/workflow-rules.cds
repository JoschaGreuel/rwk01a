// Import the review service
using { ReviewService } from '../../srv/review-service';

// Configure action availability and UI refresh
annotate ReviewService.Reviews with actions {

    startReview @(

        Core.OperationAvailable: {
            $edmJson: {
                $Eq: [{ $Path: 'in/status' }, 'PENDING']
            }
        },

        Common.SideEffects: {
            TargetProperties: ['in/status']
        }
    );

    approve @(

        Core.OperationAvailable: {
            $edmJson: {
                $Eq: [{ $Path: 'in/status' }, 'IN_REVIEW']
            }
        },

        Common.SideEffects: {
            TargetProperties: [
                'in/status',
                'in/decisionNote'
            ]
        }
    );

    reject @(

        Core.OperationAvailable: {
            $edmJson: {
                $Eq: [{ $Path: 'in/status' }, 'IN_REVIEW']
            }
        },

        Common.SideEffects: {
            TargetProperties: [
                'in/status',
                'in/decisionNote'
            ]
        }
    );
};
