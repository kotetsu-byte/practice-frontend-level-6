<template>
    <div class="create">
        <h1>Изменить дело</h1>
        <form @submit.prevent="save">
            <label for="">Название</label>
            <input type="text" v-model="name"><br>
            <label for="">Описание</label>
            <input type="text" v-model="description"><br>
            <button type="submit">Сохранить</button>
        </form>
    </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex/dist/vuex.cjs.js';

export default {
    props: {
        id: {type: Number, required: true}
    },
    data() {
        return {
            name: '',
            description: '',
            done: null,
        }
    },
    methods: {
        ...mapActions(['editJob']),
        display() {
           let job = this.getJobById(this.id)
            this.name = job.name
            this.description = job.description
            this.done = job.done
        },
        save() {
            let job = {
                id: this.id,
                name: this.name,
                description: this.description,
                done: this.done
            }
            this.editJob(job)
            this.$router.push('/')
        }
    },
    computed: {
        ...mapGetters(['getJobById'])
    },
    mounted() {
        this.display()
    }
}
</script>

<style scoped>
input {
    resize: none;
    padding: 10px 20px;
    border-radius: 10px;
    margin: 10px;
}
button {
    background-color: none;
    border: none;
    padding: 10px 20px;
    cursor: pointer;
    border-radius: 10px;
}
</style>