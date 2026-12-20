<template>
  <!-- This extra div element is included to help with consistency in the 
       tests.  Without it the BFormGroup can sometimes be optimized away 
       making tests that use it in cy.get statements fail. 
  -->
  <div>
    <BFormGroup
      id="component-group"
      data-cy="component-group"
    >
      <!-- Add FarmData2 components here to build this component. 
          Other components in the `components/` directory provide useful examples.

          Every element that might be used in a test should have an `id` and a 
          `data-cy` attribute.  The value of these attributes should be the same.
      -->
      <SelectorBase
        id="activity-type-selector"
        data-cy="activity-type-selector"
        label="Type"
        invalidFeedbackText="An activity type is required."
        v-bind:options="activityTypes"
        v-bind:required="required"
        v-bind:selected="selected"
        v-bind:showValidityStyling="showValidityStyling"
        v-on:update:selected="handleUpdateSelected($event)"
        v-on:valid="handleValid($event)"
      />
    </BFormGroup>
  </div>
</template>

<script>
  import SelectorBase from '@comps/SelectorBase/SelectorBase.vue';
  import * as farmosUtil from '@libs/farmosUtil/farmosUtil.js';
  /*
   * Import any libraries or FarmData2 components being used in this component here.
   */

  /**
   * The ActivityTypeSelector provides a dropdown for selecting an activity type.
   *
   * It loads the available activity types from the farmOS log categories.
   *
   * ## Live Example
   *
   * <a href="https://%HOST_NAME%/fd2_examples/activity_type_selector">The ActivityTypeSelector Example</a>
   *   - Example Source: <a href="./ActivityTypeSelector.ex.src.md">modules/farm_fd2_examples/src/entrypoints/activity_type_selector/App.vue</a>
   *   - Component Source: <a href="./ActivityTypeSelector.comp.src.md">components/ActivityTypeSelector/ActivityTypeSelector.vue</a>
   *
   * ## Usage Example
   *
   * ```html
   * <ActivityTypeSelector
   *   id="activity-type-selector"
   *   data-cy="activity-type-selector"
   *   v-bind:required="required"
   *   v-bind:showValidityStyling="validity.showStyling"
   *   v-model:selected="form.activityType"
   *   v-on:valid="validity.activityType = $event"
   *   v-on:ready="createdCount++"
   * />
   * ```
   *
   * ## `data-cy` Attributes
   *
   * Attribute Name        | Description
   * ----------------------| -----------
   * `component-group`     | The `BFormGroup` component containing this component.
   * `activity-type-selector` | The `SelectorBase` dropdown containing the activity types.
   */
  export default {
    name: 'ActivityTypeSelector',
    components: {
      /*
       * The SelectorBase component provides the activity type dropdown.
       */
      SelectorBase,
    },
    /*
     * This component will relay all of the events from the FarmData2 base component that it uses.
     * All of the FarmData2 components have `ready` event and `valid` events. The `ready` event
     * indicates when the component is fully initialized and ready for use. The `valid`
     * events. Other events emitted by the base component will need to be relayed as well. See the
     * event handler methods below for examples of how to relay events from the base component.
     */
    emits: ['error', 'ready', 'update:selected', 'valid'],
    props: {
      /*
       * Every component will have props for `required` and `showValidityStyling`. These props
       * will need to be passed on to the base component using `v-bind` in the template.
       */

      /**
       * Whether a value for the input element is required or not.
       */
      required: {
        type: Boolean,
        default: false,
      },
      /**
       * The name of the selected activity type.
       * This prop is passed to the SelectorBase component.
       */
      selected: {
        type: String,
        default: null,
      },
      /**
       * Whether validity styling should appear on input elements.
       */
      showValidityStyling: {
        type: Boolean,
        default: false,
      },
      /*
       * The required, selected, and showValidityStyling props are passed through to SelectorBase.
       */
    },
    data() {
      return {
        activityTypes: [],
      };
    },
    computed: {},
    methods: {
      /*
       * This method relays the `valid` event from the base component.
       */
      handleValid(event) {
        /**
         * The validity of the selected activity type has changed.
         * @property {boolean} event whether the selected activity type is valid or not.
         */
        this.$emit('valid', event);
      },
      handleUpdateSelected(event) {
        /**
         * The selected activity type has changed.
         * @property {string} event the newly selected activity type.
         */
        this.$emit('update:selected', event);
      },
    },
    watch: {},
    async created() {
      /*
       * The base component emits the initial validity event, which is relayed through
       * handleValid after the base component is created.
       */

      /*
       * Load the activity types from farmOS using the farmosUtil library.
       *
       * The component must emit a `ready` event when it is fully initialized and ready for use.
       * This event indicates that the component is ready to receive user input and can be used.
       *
       * Other components in the `components/` directory provide useful examples of
       * how to implement these calls.
       */
      try {
        const logCategories = await farmosUtil.getLogCategories();
        this.activityTypes = logCategories.map(
          (category) => category.attributes.name
        );
        /**
         * The component is ready for use.
         */
        this.$emit('ready');
      } catch (error) {
        console.error('ActivityTypeSelector: Error fetching activity types.');
        console.error(error);
        this.$emit('error', 'Unable to fetch activity types.');
      }
    },
  };
</script>
