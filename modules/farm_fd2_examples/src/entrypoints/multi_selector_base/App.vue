<template>
  <h3>MultiSelectorBase Example</h3>
  <p>
    The MultiSelectorBase component allows the user to select multiple items
    with multiple dropdowns.
  </p>

  <hr />
  <MultiSelectorBase
    id="multi-selector-base"
    data-cy="multi-selector-base"
    v-bind:invalid-feedback-text="invalidText"
    v-bind:required="required"
    v-bind:showValidityStyling="validity.showStyling"
    v-bind:allowDuplicateSelections="allowDuplicates"
    v-bind:selected="form.selected"
    v-bind:options="options"
    v-bind:popupUrl="popupUrl"
    v-on:valid="
      (valid) => {
        validity.selected = valid;
      }
    "
    v-on:ready="createdCount++"
    v-on:error="(msg) => showErrorToast('Network Error', msg)"
  />

  <hr />
  <h5>Component Props:</h5>
  <table class="example-table">
    <thead>
      <tr>
        <th>Prop</th>
        <th>Control</th>
        <th>Value</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>allowDuplicateSelections</td>
        <td>
          <BFormCheckbox
            id="duplicate-selections-checkbox"
            data-cy="duplicate-selections-checkbox"
            switch
            v-model="allowDuplicates"
          />
        </td>
        <td>{{ allowDuplicates }}</td>
      </tr>
      <tr>
        <td>invalidFeedbackText</td>
        <td>
          <BFormTextarea
            id="invalid-feedback-text"
            data-cy="invalid-feedback-text"
            placeholder="Enter some invalid feedback text..."
            lazy
            v-model="invalidText"
            v-bind:formatter="(value) => value.trim()"
          />
        </td>
        <td>{{ invalidText }}</td>
      </tr>
      <tr>
        <td>options</td>
        <td>
          <BButton
            id="add-option-button"
            data-cy="add-option-button"
            variant="outline-primary"
            size="sm"
            v-on:click="
              index = this.options.indexOf('six');
              if (index > -1) {
                this.options.splice(index, 1);
              } else {
                this.options.push('six');
              }
            "
          >
            Toggle sixth option
          </BButton>
        </td>
        <td>{{ options }}</td>
      </tr>
      <tr>
        <td>popupUrl</td>
        <td>
          <BButton
            id="popup-url-button"
            data-cy="popup-url-button"
            variant="outline-primary"
            size="sm"
            v-on:click="this.popupUrl = 'date_selector'"
            v-bind:disabled="this.popupUrl != null"
          >
            DateSelector URL
          </BButton>
          <BButton
            id="popup-clear-url-button"
            data-cy="popup-clear-url-button"
            variant="outline-primary"
            size="sm"
            v-on:click="this.popupUrl = null"
            v-bind:disabled="this.popupUrl == null"
          >
            Clear Url
          </BButton>
        </td>
        <td>{{ popupUrl }}</td>
      </tr>
      <tr>
        <td>required</td>
        <td>
          <BFormCheckbox
            id="required-checkbox"
            data-cy="required-checkbox"
            switch
            v-model="required"
          />
        </td>
        <td>{{ required }}</td>
      </tr>
      <tr>
        <td>selected</td>
        <td>
          <BButton
            id="select-first-button"
            data-cy="select-first-button"
            variant="outline-primary"
            size="sm"
            v-on:click="this.form.selected.push('one')"
            v-bind:disabled="form.selected.includes('one')"
          >
            Select first option
          </BButton>
        </td>
        <td>{{ form.selected }}</td>
      </tr>
      <tr>
        <td>showValidityStyling</td>
        <td>
          <BFormCheckbox
            id="styling-checkbox"
            data-cy="styling-checkbox"
            switch
            v-model="validity.showStyling"
          />
        </td>
        <td>{{ validity.showStyling }}</td>
      </tr>
    </tbody>
  </table>

  <h5>Component Event Payloads:</h5>
  <table class="example-table">
    <thead>
      <tr>
        <th>Event</th>
        <th>Payload</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>update:selected</td>
        <td>{{ form.selected }}</td>
      </tr>
      <tr>
        <td>valid</td>
        <td>{{ validity.selected }}</td>
      </tr>
      <tr>
        <td>value</td>
        <td>{{ this.data }}</td>
      </tr>
    </tbody>
  </table>

  <div
    id="page-loaded"
    data-cy="page-loaded"
    v-show="false"
  >
    {{ pageDoneLoading }}
  </div>
</template>

<script>
  import MultiSelectorBase from '@comps/MultiSelectorBase/MultiSelectorBase.vue';

  export default {
    components: {
      MultiSelectorBase,
    },
    data() {
      return {
        required: true,
        form: {
          selected: [],
        },
        validity: {
          showStyling: false,
          selected: false,
        },
        allowDuplicates: false,
        createdCount: 0,
        options: ['one', 'two', 'three', 'four', 'five'],
        popupUrl: null,
        invalidText: '',
      };
    },
    methods: {},
    watch: {},
    computed: {
      pageDoneLoading() {
        return this.createdCount == 2;
      },
    },
    created() {
      this.createdCount++;
    },
  };
</script>

<style>
  @import url('@css/fd2-examples.css');
  @import url('@css/fd2-mobile.css');

  /**
 * This ensures that the css for this file is picked up by the builder.
 * Not sure why this is necessary, but without it the css imports
 * above are not processed.
 */
  multi-selector-base-hack {
    display: none;
  }
</style>
