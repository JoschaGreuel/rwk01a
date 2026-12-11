// Import the SAP CAP framework
import cds from '@sap/cds';

// Register the custom service implementation
export default async function () {

    // Connect to the external SAP Business Partner API
    const s4 = await cds.connect.to('API_BUSINESS_PARTNER');

    // Forward read requests to the external SAP API
    this.on('READ', 'BusinessPartners', req => s4.run(req.query));
}