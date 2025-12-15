<template>
  <v-container>
    <v-row>
      <v-btn color="primary" class="mb-4" @click="openDialog('create')">
        Nuevo registro
      </v-btn>

      <v-col cols="12" sm="6" md="4" v-for="item in items" :key="item.id">
        <v-card class="mx-auto" max-width="344">
          <v-img :src="item.img" height="200px"></v-img>

          <v-card-title>{{ item.title }}</v-card-title>
          <v-card-subtitle>{{ item.subtitle }}</v-card-subtitle>

          <v-card-actions>
            <v-btn color="orange lighten-2" text>Explore</v-btn>
            <v-spacer></v-spacer>

            <!--expandir -->
            <v-btn icon @click="item.show = !item.show">
              <v-icon>{{ item.show ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
            </v-btn>

            <!-- editar -->
            <v-btn icon color="blue" @click="openDialog('edit', item)">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>

            <!--eliminar -->
            <v-btn icon color="red" @click="deleteItem(item)">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </v-card-actions>

          <v-expand-transition>
            <div v-show="item.show">
              <v-divider></v-divider>
              <v-card-text>{{ item.text }}</v-card-text>
            </div>
          </v-expand-transition>
        </v-card>
      </v-col>
    </v-row>

    <!-- Crear/Editar -->
    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>{{ dialogMode === 'create' ? 'Crear' : 'Editar' }}</v-card-title>
        <v-card-text>
          <v-text-field v-model="editedItem.title" label="Título"></v-text-field>
          <v-text-field v-model="editedItem.subtitle" label="Subtítulo"></v-text-field>
          <v-textarea v-model="editedItem.text" label="Texto"></v-textarea>
          <v-text-field v-model="editedItem.img" label="URL Imagen"></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-btn color="primary" @click="save">Guardar</v-btn>
          <v-btn text @click="dialog=false">Cancelar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
export default {
  data: () => ({
    items: [
      {
        id: 1,
        title: "Examen Segunda Oportunidad",
        subtitle: "sistema CRUD en vuetify 2",
        text: "Crear navegación para las rutas: inicio, nostros y altas. 15/12/25",
        img: "https://cdn.vuetifyjs.com/images/cards/sunshine.jpg",
        show: false
      }
    ],
    dialog: false,
    dialogMode: 'create',
    editedItem: {}
  }),
  methods: {
    openDialog(mode, item = {}) {
      this.dialogMode = mode
      this.editedItem = { ...item }
      this.dialog = true
    },
    save() {
      if (this.dialogMode === 'create') {
        this.items.push({ ...this.editedItem, id: Date.now(), show: false })
      } else {
        const index = this.items.findIndex(i => i.id === this.editedItem.id)
        Object.assign(this.items[index], this.editedItem)
      }
      this.dialog = false
    },
    deleteItem(item) {
      this.items = this.items.filter(i => i.id !== item.id)
    }
  }
}
</script>
