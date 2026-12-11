using ReviewService as service from '../../srv/review-service';
annotate service.Reviews with @(
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : businessPartnerID,
            Label : 'businessPartnerID',
        },
        {
            $Type : 'UI.DataField',
            Value : decisionNote,
            Label : 'decisionNote',
        },
        {
            $Type : 'UI.DataField',
            Value : proposedName,
            Label : 'proposedName',
        },
        {
            $Type : 'UI.DataField',
            Value : reason,
            Label : 'reason',
        },
        {
            $Type : 'UI.DataField',
            Value : reviewer,
            Label : 'reviewer',
        },
        {
            $Type : 'UI.DataField',
            Value : status,
            Label : 'status',
        },
    ],
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Form',
            ID : 'Form',
            Target : '@UI.FieldGroup#Form',
        },
    ],
    UI.FieldGroup #Form : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : businessPartnerID,
                Label : 'businessPartnerID',
            },
            {
                $Type : 'UI.DataField',
                Value : decisionNote,
                Label : 'decisionNote',
            },
            {
                $Type : 'UI.DataField',
                Value : proposedName,
                Label : 'proposedName',
            },
            {
                $Type : 'UI.DataField',
                Value : reason,
                Label : 'reason',
            },
            {
                $Type : 'UI.DataField',
                Value : reviewer,
                Label : 'reviewer',
            },
            {
                $Type : 'UI.DataField',
                Value : status,
                Label : 'status',
            },
        ],
    },
    UI.Identification : [
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'ReviewService.startReview',
            Label : 'startReview',
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'ReviewService.reject',
            Label : 'reject',
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'ReviewService.approve',
            Label : 'approve',
        },
    ],
);

annotate service.Reviews with {
    businessPartnerID @(
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'BusinessPartners',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterInOut',
                    LocalDataProperty : businessPartnerID,
                    ValueListProperty : 'BusinessPartner',
                },
            ],
        },
        Common.ValueListWithFixedValues : true,
)};

annotate service.BusinessPartners with {
    BusinessPartner @(
        Common.Text : BusinessPartnerFullName,
        Common.Text.@UI.TextArrangement : #TextLast,
)};

