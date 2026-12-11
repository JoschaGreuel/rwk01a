using BusinessPartnerService as service from '../../srv/business-partner-service';
annotate service.BusinessPartners with @(
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : BusinessPartner,
            Label : 'BusinessPartner',
        },
        {
            $Type : 'UI.DataField',
            Value : BusinessPartnerFullName,
            Label : 'BusinessPartnerFullName',
        },
    ]
);

