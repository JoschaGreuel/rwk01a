namespace training.review;

using { cuid, managed } from '@sap/cds/common';

entity Reviews : cuid, managed {
    businessPartnerID : String(10) not null;
    proposedName      : String(255) not null;
    reason            : String(500);
    reviewer          : String(100);
    status            : String(20) default 'PENDING';
    decisionNote      : String(500);
}