sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"traning/review/businesspartnerexplorer/test/integration/pages/BusinessPartnersList",
	"traning/review/businesspartnerexplorer/test/integration/pages/BusinessPartnersObjectPage"
], function (JourneyRunner, BusinessPartnersList, BusinessPartnersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('traning/review/businesspartnerexplorer') + '/test/flp.html#app-preview',
        pages: {
			onTheBusinessPartnersList: BusinessPartnersList,
			onTheBusinessPartnersObjectPage: BusinessPartnersObjectPage
        },
        async: true
    });

    return runner;
});

