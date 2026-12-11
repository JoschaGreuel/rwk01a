sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"training/review/reviewmanagement/test/integration/pages/ReviewsList",
	"training/review/reviewmanagement/test/integration/pages/ReviewsObjectPage"
], function (JourneyRunner, ReviewsList, ReviewsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('training/review/reviewmanagement') + '/test/flp.html#app-preview',
        pages: {
			onTheReviewsList: ReviewsList,
			onTheReviewsObjectPage: ReviewsObjectPage
        },
        async: true
    });

    return runner;
});

