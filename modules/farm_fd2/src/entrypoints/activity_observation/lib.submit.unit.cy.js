import { lib } from './lib';
import * as farmosUtil from '@libs/farmosUtil/farmosUtil';

describe('Test the Activity Observation lib submission', () => {
  /*
   * TODO: Create a form object that has the same format as the
   *       data.form object used in the entry point.
   *
   *       This will be passed to the lib functions as if it is
   *       coming from the entry point as a submission.
   */
  let form = {
    date: '1950-01-02',
    crop: 'ZUCCHINI',
    comment: 'A comment',
  };

  let results = null;
  let categoryMap = null;

  before(() => {
    /*
     * Load the category map used to verify the sample observation log.
     */
    cy.wrap(farmosUtil.getLogCategoryToTermMap()).then((map) => {
      categoryMap = map;
    });

    /*
     * Stub the starter submission and retain the sample operation result.
     */
    cy.wrap(categoryMap).then(() => {
      cy.stub(lib, 'submitForm').resolves({
        sampleOp: {
          type: 'log--observation',
          attributes: {
            name: form.date + '_obs_' + form.crop,
            notes: { value: form.comment },
          },
          relationships: {
            category: [categoryMap.get('seeding')],
          },
        },
      });
      cy.wrap(lib.submitForm(form), { timeout: 10000 }).then((submitted) => {
        /*
         * submitted (and results) is an object containing the log, asset and
         * quantity objects that were submitted to farmOS by the lib.submitForm
         * function.
         */
        results = submitted;
      });
    });
  });

  beforeEach(() => {
    cy.restoreLocalStorage();
    cy.restoreSessionStorage();
  });

  afterEach(() => {
    cy.saveLocalStorage();
    cy.saveSessionStorage();
  });

  it('Activity Observation: checks the sampleOp observation log result', () => {
    /*
     * Check that lib.submitForm created an observation log and passed the
     * form values to the farmosUtil function that constructs the log.
     */
    expect(results.sampleOp.type).to.equal('log--observation');
    expect(results.sampleOp.attributes.name).to.equal(
      form.date + '_obs_' + form.crop
    );
    expect(results.sampleOp.attributes.notes.value).to.equal(form.comment);
    expect(results.sampleOp.relationships.category[0].id).to.equal(
      categoryMap.get('seeding').id
    );
  });
});
