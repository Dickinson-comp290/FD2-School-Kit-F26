<template>
  <div>
    <h3>SortOrderButton Example</h3>
    <p>
      The SortOrderButton component allows the user to toggle the sort order
      between ascending and descending.
    </p>

    <hr />
    <BForm>
      <BTableSimple
        id="example-table"
        data-cy="example-table"
        small
        responsive
        striped
      >
        <BThead>
          <BTr>
            <BTh>
              <SortOrderButton
                id="sort-order-button-letters"
                data-cy="sort-order-button-letters"
                v-bind:label="label"
                v-bind:sortOrder="sortColumn === 'letters' ? sortOrder : 'none'"
                v-on:sort="handleSort($event, 'letters')"
                v-on:ready="createdCount++"
              />
            </BTh>
            <BTh>
              <SortOrderButton
                id="sort-order-button-numbers"
                data-cy="sort-order-button-numbers"
                v-bind:label="'numbers'"
                v-bind:sortOrder="sortColumn === 'numbers' ? sortOrder : 'none'"
                v-on:sort="handleSort($event, 'numbers')"
                v-on:ready="createdCount++"
              />
            </BTh>
            <BTh>
              <SortOrderButton
                id="sort-order-button-'letters and numbers'"
                data-cy="sort-order-button-'letters and numbers'"
                v-bind:label="'letters and numbers'"
                v-bind:sortOrder="
                  sortColumn === 'letters and numbers' ? sortOrder : 'none'
                "
                v-on:sort="handleSort($event, 'letters and numbers')"
                v-on:ready="createdCount++"
              />
            </BTh>
          </BTr>
        </BThead>
        <BTbody>
          <BTr
            v-for="(row, index) in sortedRows"
            v-bind:key="index"
          >
            <BTd>{{ row.letters }}</BTd>
            <BTd>{{ row.numbers }}</BTd>
            <BTd>{{ row['letters and numbers'] }}</BTd>
          </BTr>
        </BTbody>
      </BTableSimple>
    </BForm>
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
          <td>label</td>
          <td>
            <BFormInput
              id="sort-order-label-input"
              data-cy="sort-order-label-input"
              v-model="label"
            />
          </td>
          <td>{{ label }}</td>
        </tr>
        <tr>
          <td>sortOrder</td>
          <td>
            <div class="sort-order-controls">
              <BButton
                id="sort-column-letters"
                data-cy="sort-column-letters"
                v-on:click="setSortColumn('letters')"
                v-bind:disabled="sortColumn === 'letters'"
                variant="outline-primary"
                size="md"
              >
                {{ label }}
              </BButton>
              <BButton
                id="sort-column-numbers"
                data-cy="sort-column-numbers"
                v-on:click="setSortColumn('numbers')"
                v-bind:disabled="sortColumn === 'numbers'"
                variant="outline-primary"
                size="md"
              >
                Numbers
              </BButton>
              <BButton
                id="sort-column-letters-and-numbers"
                data-cy="sort-column-letters-and-numbers"
                v-on:click="setSortColumn('letters and numbers')"
                v-bind:disabled="sortColumn === 'letters and numbers'"
                variant="outline-primary"
                size="md"
              >
                Letters and Numbers
              </BButton>
            </div>
            <div class="sort-order-controls">
              <BButton
                id="sort-order-none"
                data-cy="sort-order-none"
                v-on:click="setSortOrder('none')"
                v-bind:disabled="sortOrder === 'none'"
                variant="outline-primary"
                size="md"
              >
                None
              </BButton>
              <BButton
                id="sort-order-asc"
                data-cy="sort-order-asc"
                v-on:click="setSortOrder('asc')"
                v-bind:disabled="sortOrder === 'asc'"
                variant="outline-primary"
                size="md"
              >
                Asc
              </BButton>
              <BButton
                id="sort-order-desc"
                data-cy="sort-order-desc"
                v-on:click="setSortOrder('desc')"
                v-bind:disabled="sortOrder === 'desc'"
                variant="outline-primary"
                size="md"
              >
                Desc
              </BButton>
            </div>
          </td>
          <td>
            <details>
              <pre>{{ JSON.stringify(sortOrderPropValues, null, 2) }}</pre>
            </details>
          </td>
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
          <td>sort</td>
          <td>
            <details>
              <pre>{{ JSON.stringify(sortPayload, null, 2) }}</pre>
            </details>
          </td>
        </tr>
      </tbody>
    </table>

    <div
      data-cy="page-loaded"
      v-show="false"
    >
      {{ pageDoneLoading }}
    </div>
  </div>
</template>

<script>
  import SortOrderButton from '@comps/SortOrderButton/SortOrderButton.vue';

  export default {
    components: {
      SortOrderButton,
    },
    data() {
      return {
        rows: [
          { letters: 'A', numbers: 3, 'letters and numbers': 'A3' },
          { letters: 'C', numbers: 1, 'letters and numbers': 'C1' },
          { letters: 'B', numbers: 10, 'letters and numbers': 'A1' },
          { letters: 'D', numbers: 4, 'letters and numbers': 'D4' },
        ],
        sortColumn: 'letters',
        sortOrder: 'none',
        label: 'letters',
        sortPayload: {},
        createdCount: 0,
      };
    },
    computed: {
      sortOrderPropValues() {
        return {
          [this.label]: this.sortColumn === 'letters' ? this.sortOrder : 'none',
          numbers: this.sortColumn === 'numbers' ? this.sortOrder : 'none',
          'letters and numbers':
            this.sortColumn === 'letters and numbers' ? this.sortOrder : 'none',
        };
      },
      sortedRows() {
        if (this.sortOrder === 'none') {
          return this.rows;
        }
        if (this.sortColumn) {
          return [...this.rows].sort((a, b) => {
            if (a[this.sortColumn] < b[this.sortColumn]) {
              return this.sortOrder === 'asc' ? -1 : 1;
            } else if (a[this.sortColumn] > b[this.sortColumn]) {
              return this.sortOrder === 'asc' ? 1 : -1;
            } else {
              return 0;
            }
          });
        }
        return this.rows;
      },
      pageDoneLoading() {
        return this.createdCount == 4;
      },
    },
    methods: {
      handleSort(payload, column) {
        this.sortColumn = column;
        this.sortOrder = payload.sortOrder;
        this.sortPayload = payload;
      },
      setSortColumn(column) {
        this.sortColumn = column;
      },
      setSortOrder(order) {
        this.sortOrder = order;
      },
    },
    created() {
      this.createdCount++;
    },
  };
</script>

<style scoped>
  @import url('@css/fd2-examples.css');
  @import url('@css/fd2-mobile.css');

  .example-table {
    margin-top: 20px;
    border-collapse: collapse;
  }

  .example-table th,
  .example-table td {
    border: 1px solid #ddd;
    padding: 8px;
  }

  .example-table th {
    background-color: #f2f2f2;
    text-align: left;
  }

  .example-table td {
    text-align: left;
  }

  .sort-order-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 4px;
  }
</style>
