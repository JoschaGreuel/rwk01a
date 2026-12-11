// Import the external SAP Business Partner API
using { API_BUSINESS_PARTNER as s4 }
    from './external/API_BUSINESS_PARTNER';

// Expose Business Partner information
service BusinessPartnerService {

    // Allow read operations only
    @readonly

    entity BusinessPartners as projection on s4.A_BusinessPartner {

        // Unique Business Partner identifier
        key BusinessPartner,

        // Full Business Partner name
        BusinessPartnerFullName
    };
}