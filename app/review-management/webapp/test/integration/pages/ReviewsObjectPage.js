sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'training.review.reviewmanagement',
            componentId: 'ReviewsObjectPage',
            contextPath: '/Reviews'
        },
        CustomPageDefinitions
    );
});