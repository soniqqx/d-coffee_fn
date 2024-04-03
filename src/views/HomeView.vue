<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import ErrorLoginDialog from './ErrorLoginDialog.vue'

</script>

<template>
  <v-card elevation="3" class="mb-3" style="height: 485px">
    <v-carousel hide-delimiters>
      <!-- First Carousel Item -->
      <v-carousel-item src="src\assets\1.jpg" cover>
        <v-row
          align="center"
          justify="center"
          class="fill-height"
          style="backdrop-filter: blur(2px)"
        >
          <v-col align="center">
            <h1>HOME</h1>
          </v-col>
        </v-row>
      </v-carousel-item>

      <!-- Second Carousel Item -->
      <v-carousel-item src="src\assets\2.jpg" cover>
        <v-row
          align="center"
          justify="center"
          class="fill-height"
          style="backdrop-filter: blur(2px)"
        >
          <v-col align="center">
            <h1>MAKE COFFEE</h1>
          </v-col>
        </v-row>
      </v-carousel-item>

      <!-- Third Carousel Item -->
      <v-carousel-item src="src\assets\3.jpg" cover>
        <v-row
          align="center"
          justify="center"
          class="fill-height"
          style="backdrop-filter: blur(2px)"
        >
          <v-col align="center">
            <h1>MAKE YOU HAPPY</h1>
          </v-col>
        </v-row>
      </v-carousel-item>
    </v-carousel>
  </v-card>
  <ErrorLoginDialog></ErrorLoginDialog>
</template>
<style scoped>
div {
  font-family: 'Kanit';
}

.sheet {
  width: 80px;
  height: 80px;
  border-radius: 50%;
}

h1 {
  color: white;
  font-size: 150px;
  letter-spacing: calc(1em / 16);
  -webkit-text-fill-color: transparent;
  -webkit-text-stroke-width: 0.1px;
}
</style>
