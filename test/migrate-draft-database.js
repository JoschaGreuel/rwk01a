// Import SQLite and assertion modules
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';

// Connect to the new SQLite database
const db = new DatabaseSync('db.sqlite-draft');

// Define the columns to be migrated
const columns = `
    ID,
    createdAt,
    createdBy,
    modifiedAt,
    modifiedBy,
    businessPartnerID,
    proposedName,
    reason,
    reviewer,
    status,
    decisionNote
`;

try {

    // Connect to the original database backup
    db.exec(`
        ATTACH DATABASE 'db.sqlite-before-draft' AS original
    `);

    // Retrieve all original review records
    const original = db.prepare(`
        SELECT ${columns}
        FROM original.training_review_Reviews
        ORDER BY ID
    `).all();

    // Display and verify the original record count
    console.log('Original records:', original.length);

    assert.equal(original.length, 12);

    // Start a database transaction
    db.exec('BEGIN TRANSACTION');

    // Remove initial data and copy the original records
    db.exec(`
        DELETE FROM main.training_review_Reviews;

        INSERT INTO main.training_review_Reviews (${columns})
        SELECT ${columns}
        FROM original.training_review_Reviews;
    `);

    // Retrieve all migrated review records
    const migrated = db.prepare(`
        SELECT ${columns}
        FROM main.training_review_Reviews
        ORDER BY ID
    `).all();

    // Verify that all migrated records match the original records
    assert.deepEqual(migrated, original);

    // Save the database changes
    db.exec('COMMIT');

    // Display the migration results
    console.log('Migrated records:', migrated.length);

    console.log(
        'SUCCESS: All review records preserved.'
    );

} catch (error) {

    // Roll back changes if migration fails
    if (db.isTransaction) {
        db.exec('ROLLBACK');
    }

    // Display the error and indicate failure
    console.error(error);
    process.exitCode = 1;

} finally {

    // Close the database connection
    db.close();
}


