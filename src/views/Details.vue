<template>
    <div class="details">
        <h1>Детали</h1>
        <table>
            <tr>
                <th>ID</th>
                <td>{{ id }}</td>
            </tr>
            <tr>
                <th>Название</th>
                <td>{{ name }}</td>
            </tr>
            <tr>
                <th>Описание</th>
                <td>{{ description }}</td>
            </tr>
            <tr>
                <th>Выполнено</th>
                <td>{{ isDone() }}</td>
            </tr>
        </table><br>
        <button @click="back()">Назад</button>
    </div>
    
</template>

<script>
import { mapGetters } from 'vuex/dist/vuex.cjs.js';

export default {
    props: {
        id: {type: Number, required: true}
    },
    data() {
        return {
            name: '',
            description: '',
            done: null
        }
    },
    methods: {
        display() {
            let job = this.getJobById(this.id)
            this.name = job.name
            this.description = job.description
            this.done = job.done
        },
        isDone() {
            if(this.done === true) {
                return "Выполнено"
            } else {
                return "Не выполнено"
            }
        },
        back() {
            this.$router.push('/')
        }
    },
    computed: {
        ...mapGetters(['getJobById'])
    },
    mounted() {
        this.display();
    }
}
</script>

<style>
table {
    margin: auto;
}

table, table td, table th {
    border: 1px black solid;
    border-collapse: collapse;
}

table td, table th {
    padding: 10px 20px;
}
button {
    background-color: none;
    border: none;
    padding: 10px 20px;
    cursor: pointer;
    border-radius: 10px;
}
</style>