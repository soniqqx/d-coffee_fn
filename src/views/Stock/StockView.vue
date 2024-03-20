<script setup lang="ts">
import type { Stock } from '@/types/Stock'
import { computed, nextTick, onMounted, ref } from 'vue'
import type { VForm } from 'vuetify/components'
import { useStockStore } from '@/stores/stock'
const page = ref(1)
const itemsPerPage = ref<any>(8)
const dialog = ref(false)
const search = ref<string>('')
const AlmostDialog = ref(false)
const dialogDelete = ref(false)
const PrintDialog = ref(false)
const RecordDialog = ref(false)
const Addnewdialog = ref(false)
let editedIndex = -1
const loading = ref(false)
const refForm = ref<VForm | null>(null)
const stockStore = useStockStore()
const records = ref<Array<{ id: number; dateTime: string }>>([])
const pageCount = computed(() => {
  return Math.ceil(stockStore.products.length / itemsPerPage.value)
})
const filteredProducts = computed(() => {
  const searchLower = search.value.toLowerCase()
  return formattedProducts.value.filter((product) =>
    product.name.toLowerCase().includes(searchLower)
  )
})
const headers = [
  {
    title: 'ID',
    key: 'id',
    value: 'id'
  },
  {
    title: 'Image',
    key: 'image'
  },
  {
    title: 'Name',
    key: 'name',
    value: 'name'
  },
  {
    title: 'Price',
    key: 'price',
    value: (item: Stock) => item.priceUnit.toFixed(2)
  },
  {
    title: 'Quantity',
    key: 'quantity',
    value: 'quantity'
  },
  {
    title: 'Value',
    key: 'value',
    value: (item: Stock) => item.value.toFixed(2)
  },
  {
    title: 'Status',
    key: 'stock',
    value: 'stock'
  },
  { title: 'Actions', key: 'actions', sortable: false }
]
const Statusheaders = [
  {
    title: 'ID',
    key: 'id',
    value: 'id'
  },
  {
    title: 'Name',
    key: 'name',
    value: 'name'
  },
  {
    title: 'Price',
    key: 'price',
    value: (item: Stock) => item.priceUnit.toFixed(2)
  },
  {
    title: 'Quantity',
    key: 'quantity',
    value: 'quantity'
  },
  {
    title: 'Value',
    key: 'value',
    value: (item: Stock) => item.value.toFixed(2)
  },
  {
    title: 'Status',
    key: 'stock',
    value: 'stock'
  },
  { title: 'Actions', key: 'actions', sortable: false }
]
const Recordheaders = [
  {
    title: 'ID',
    value: 'id'
  },
  {
    title: 'Date',
    value: 'date'
  },
  {
    title: 'Actions',
    value: 'actions',
    sortable: false
  }
];
const OutofStockCount = computed(() =>
  filteredProducts.value.filter((product) => product.quantity == 0)
)
const AlmostOutofStockCount = computed(() =>
  filteredProducts.value.filter((product) => product.quantity > 0 && product.quantity <= 10)
)
const formattedProducts = computed(() =>
  stockStore.products.map((product) => ({
    ...product,
  }))
)
async function deleteItem(item: Stock) {
  if (!item.id) return
  await stockStore.getStock(item.id)
  dialogDelete.value = true
  editedIndex = -1
}
async function deleteItemConfirm() {
  await stockStore.deleteStock()
  closeDelete()
}
function closeDelete() {
  dialogDelete.value = false
  nextTick(() => {
    stockStore.clearForm()
  })
}
async function editItem(item: Stock) {
  if (!item.id) return
  await stockStore.getStock(item.id)
  Addnewdialog.value = true
}
async function save() {
  const { valid } = await refForm.value!.validate()
  if (!valid) return
  closeDialog()
  await stockStore.saveStock()
}
function closeDialog() {
  Addnewdialog.value = false
  nextTick(() => {
    stockStore.clearForm()
    editedIndex = -1
  })
}
onMounted(() => {
  stockStore.getStocks()
})
</script>

<template>
  <div>
    <!-- inventory stat -->
    <div class="text-center">
      <h1 style="text-align: left" class="ml-5">INVENTORY STATUS</h1>
      <!-- total product -->
      <v-btn class="ma-2" style="background-color: darkorchid">
        <v-icon end icon="mdi-cart" size="25px" class="mr-3"></v-icon>
        <div style="text-align: left">Total Product <br />{{ stockStore.products.length }}</div>
      </v-btn>
      <!-- total stock value -->
      <v-btn class="ma-2" style="background-color: limegreen">
        <v-icon end icon="mdi-currency-usd" size="25px" class="mr-3"></v-icon>
        <div style="text-align: left">
          Total Stock Value<br />
          {{ formattedProducts.reduce((sum, product) => sum + product.value, 0).toFixed(2) }}
        </div>
      </v-btn>
      <!-- show almost out of stock -->
      <v-btn class="ma-2" style="background-color: goldenrod; margin-bottom: 10px">
        <v-icon end icon="mdi-alert-circle" size="25px" class="mr-3"></v-icon>
        <div style="text-align: left">
          Almost Out of Stock<br />
          {{
            filteredProducts.filter((product) => product.quantity <= 10 && product.quantity > 0)
              .length
          }}
          <v-dialog v-model="AlmostDialog" activator="parent" width="auto" height="auto">
            <v-card>
              <v-card-title>ALMOST OUT OF STOCK</v-card-title>
              <v-data-table
                v-model:page="page"
                :headers="Statusheaders"
                :items="AlmostOutofStockCount"
                :items-per-page="itemsPerPage"
              >
                <template v-slot:bottom>
                  <div class="text-center pt-2">
                    <v-pagination v-model="page"></v-pagination>
                  </div>
                </template>
                <template v-slot:[`item.stock`]="{}">
                  <div class="text-left">
                    <v-chip
                      color="orange-darken-2"
                      text="Almost Out of stock"
                      class="text-uppercase"
                      label
                      size="small"
                    ></v-chip>
                  </div>
                </template>
                <template v-slot:[`item.actions`]="{ item }">
                  <v-icon size="small" class="me-2" @click="editItem(item)">mdi-pencil</v-icon>
                  <v-icon size="small" @click="deleteItem(item)" class="mr-2">mdi-delete</v-icon>
                </template>
              </v-data-table>
              <br />
            </v-card>
          </v-dialog>
        </div>
      </v-btn>
      <!-- show out of stock -->
      <v-btn class="ma-2" style="background-color: crimson">
        <v-icon icon="mdi-cart-off" size="25px" class="mr-3"></v-icon>
        <div style="text-align: left">
          Out Of Stock<br />
          {{ filteredProducts.filter((product) => product.quantity === 0).length }}
        </div>
        <v-dialog v-model="dialog" activator="parent" width="auto" height="auto">
          <v-card>
            <v-card-title>OUT OF STOCK</v-card-title>
            <v-data-table
              v-model:page="page"
              :headers="Statusheaders"
              :items="OutofStockCount"
              :items-per-page="itemsPerPage"
            >
              <template v-slot:bottom>
                <div class="text-center pt-2">
                  <v-pagination v-model="page"></v-pagination>
                </div>
              </template>
              <template v-slot:[`item.stock`]="{}">
                <div class="text-left">
                  <v-chip
                    color="red"
                    text="Out of stock"
                    class="text-uppercase"
                    label
                    size="small"
                  ></v-chip>
                </div>
              </template>
              <template v-slot:[`item.actions`]="{ item }">
                <v-icon size="small" class="me-2" @click="editItem(item)"> mdi-pencil</v-icon>
                <v-icon size="small" @click="deleteItem(item)" class="mr-2"> mdi-delete </v-icon>
              </template>
            </v-data-table>
            <br />
          </v-card>
        </v-dialog>
      </v-btn>
    </div>

    <div>
      <!-- ปุ่มSearch กับหัวข้อ   INVENTORY ITEM -->
      <v-card-title class="d-flex align-center pe-2">
        <v-icon icon="mdi-package-variant"></v-icon> &nbsp; INVENTORY ITEM
        <v-spacer></v-spacer>
        <!-- ปุ่ม search -->
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          density="compact"
          label="Search"
          single-line
          flat
          hide-details
          variant="solo-filled"
        ></v-text-field>
      </v-card-title>
      <!-- table -->
      <v-data-table
        v-model:page="page"
        :headers="headers"
        :items="filteredProducts"
        :items-per-page="itemsPerPage"
      >
        <template v-slot:bottom>
          <div class="text-center pt-2">
            <v-pagination v-model="page" :length="pageCount"></v-pagination>
          </div>
        </template>

        <!-- Stock Status -->
        <template v-slot:[`item.stock`]="{ item }">
          <div class="text-left">
            <v-chip
              :color="
                item.quantity > 0 && item.quantity <= 10
                  ? 'orange-darken-2'
                  : item.quantity == 0
                    ? 'red'
                    : 'green'
              "
              :text="
                item.quantity > 0 && item.quantity <= 10
                  ? 'Almost out of stock'
                  : item.quantity == 0
                    ? 'Out of stock'
                    : 'In stock'
              "
              class="text-uppercase"
              label
              size="small"
            ></v-chip>
          </div>
        </template>

        <!-- Stock Action -->
        <template v-slot:[`item.actions`]="{ item }">
          <v-icon size="small" class="me-2" @click="editItem(item)"> mdi-pencil</v-icon>
          <v-icon size="small" @click="deleteItem(item)" class="mr-2"> mdi-delete </v-icon>
        </template>
        <template v-slot:[`item.image`]="{ item }">
          <v-img :src="'http://localhost:3000/images/stocks/' + item.image" width="100"></v-img>
        </template>
      </v-data-table>
    </div>

    <v-dialog v-model="dialogDelete" max-width="500px">
      <v-card>
        <v-card-title class="font ma-4 pt-6" style="text-align: center"
          >you want to delete this info? 🗑️</v-card-title
        >
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="red"
            variant="flat"
            style="width: 150px; height: 50px"
            class="mb-3"
            @click="closeDelete"
            >Cancel</v-btn
          >
          <v-spacer></v-spacer>
          <v-btn
            color="success"
            variant="flat"
            style="width: 150px; height: 50px"
            class="mb-3"
            @click="deleteItemConfirm"
            >OK</v-btn
          >
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <div class="text-right">
      <!-- EditProduct -->
      <v-btn style="background-color: steelblue; width: 150px; height: 45px" class="mr-4">
        Add Product
        <v-dialog v-model="Addnewdialog" activator="parent" width="auto" persistent>
          <v-sheet width="400" height="700" class="mx-auto">
            <v-card-title style="text-align: center">Product</v-card-title>
            <v-form
              fast-fail
              @submit.prevent
              ref="refForm"
              style="margin-left: 10px; margin-right: 10px"
            >
              <v-text-field
                clearable
                v-model="stockStore.editedStock.name"
                label="Product Name"
                variant="outlined"
                class="mb-3"
                :readonly="loading"
                :rules="[(v) => !!v || 'Field is required']"
              ></v-text-field>
              <v-text-field
                type="number"
                clearable
                v-model.number="stockStore.editedStock.priceUnit"
                label="Product Price"
                variant="outlined"
                :readonly="loading"
                :rules="[(v) => v >= 0]"
              ></v-text-field>
              <v-text-field
                type="number"
                clearable
                v-model.number="stockStore.editedStock.quantity"
                label="Product Quantity"
                :readonly="loading"
                variant="outlined"
                :rules="[(v) => v >= 0]"
              ></v-text-field>
              <v-img
                class="center"
                :src="'http://localhost:3000/images/stocks/' + stockStore.editedStock.image"
                width="200"
              ></v-img>
              <v-file-input
                v-model="stockStore.editedStock.files"
                :rules="[
                  (value) => {
                    return (
                      !value ||
                      !value.length ||
                      value[0].size < 2000000 ||
                      'image size should be less than 2 MB!'
                    )
                  }
                ]"
                accept="image/png, image/jpeg"
                placeholder="Pick an image"
                prepend-icon="mdi-camera"
                label="Image"
              ></v-file-input>
              <v-btn
                style="width: 150px; height: 50px"
                variant="flat"
                @click="closeDialog"
                class="ms-5"
                color="red"
                >Cancel</v-btn
              >
              <v-btn
                style="width: 150px; height: 50px"
                variant="flat"
                @click="save"
                class="ms-10"
                color="success"
                >Save</v-btn
              >
            </v-form>
          </v-sheet>
        </v-dialog>
      </v-btn>
      <!-- Print Stock Sheet-->
      <v-btn style="background-color: MediumSeaGreen; width: 150px; height: 45px" class="mr-4">
        Print
        <v-dialog v-model="PrintDialog" activator="parent" width="600" persistent>
          <v-card>
            <v-card-title style="text-align: center" class="mb-5 mt-3"
              >Material In Stock</v-card-title
            >
            <v-sheet class="overflow-200">
              <v-row class="ml-4">
                <v-col cols="2">ID</v-col>
                <v-col cols="4">Name</v-col>
                <v-col cols="3">Price</v-col>
                <v-col cols="2">Quantity</v-col>
              </v-row>
              <v-row v-for="item in stockStore.products" :key="item.id" class="ml-4">
                <v-col cols="2">{{ item.id }}</v-col>
                <v-col cols="4">{{ item.name }}</v-col>
                <v-col cols="3">{{ item.priceUnit.toFixed(2) }}</v-col>
                <v-col cols="2">{{ item.quantity }}</v-col>
              </v-row>
            </v-sheet>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                color="red"
                style="width: 120px; height: 45px"
                variant="flat"
                @click="PrintDialog = false"
                >close</v-btn
              >
              <v-btn
                color="green"
                style="width: 120px; height: 45px"
                variant="flat"
                >Print</v-btn
              >
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-btn>

      <!-- Record CheckStock -->
      <v-btn style="background-color: firebrick; width: 150px; height: 45px" class="mr-4">
        Record
        <v-dialog v-model="RecordDialog" activator="parent" width="600">
          <v-card>
            <v-card-title style="text-align: center" class="mb-5 mt-3">Record</v-card-title>
            <v-data-table
              v-model:page="page"
              :headers="Recordheaders"
              :items="records"
              :items-per-page="itemsPerPage"
            >
              <template v-slot:header="{ props }">
                <tr>
                  <th class="text-left">{{ props.header.text }}</th>
                  <th class="text-left">{{ props.header.dateTime }}</th>
                  <th class="text-left">Actions</th>
                </tr>
              </template>
              <template v-slot:item="{ item }" >
                <tr >
                  <td class="text-left">{{ item.id }}</td>
                  <td class="text-left">{{ item.dateTime }}</td>
                  <td class="text-left">
                    <v-icon size="small" class="me-2"> mdi-magnify</v-icon>
                  </td>
                </tr>
              </template>
              <template v-slot:bottom>
                <div class="text-center pt-2">
                  <v-pagination v-model="page"></v-pagination>
                </div>
              </template>
            </v-data-table>
          </v-card>
        </v-dialog>
      </v-btn>

    <br />
  </div>
  </div>
</template>

<style scoped>
.left-half {
  height: 100%;
  background-color: #f0f0f0;
}
.right-half {
  height: 100%;
  background-color: grey;
}
.v-btn {
  width: 235px;
  height: 90px;
  color: white;
  font-family: Verdana, sans-serif;
}
div {
  font-family: 'Kanit';
}
</style>
