<template>
    <div class="home">
        <h1>Домашняя страница (Список дел)</h1>
        <table>
            <tr>
                <th>ID</th>
                <th>Название</th>
                <th>Описание</th>
                <th>Выполнено</th>
                <th>Делали</th>
                <th>Изменить</th>
                <th>Удалить</th>
            </tr>
            <tr v-for="(item, index) in jobs" :key="index">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.description }}</td>
                <td><input type="checkbox" :checked="item.done" @change="toggleDone(item)"> {{ isDone(item) }}</td>
                <td><button @click="details(item.id)">Детали</button></td>
                <td><button @click="edit(item.id)">Изменить</button></td>
                <td><button @click="del(item)">Удалить</button></td>
            </tr>
        </table><br>
        <button @click="create()" class="create-btn">Создать</button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex/dist/vuex.cjs.js';

export default {
    name: 'Home',
    data() {
        return {
            jobs: []
        }
    },
    methods: {
        ...mapActions(['deleteJob', 'toggle']),
        display() {
            this.jobs = this.getJobs;
        },
        create() {
            this.$router.push('/create')
        },
        details(id) {
            this.$router.push(`/details/${id}`)
        },
        edit(id) {
            this.$router.push(`/edit/${id}`)
        },
        del(item) {
            if(confirm('Удалить дело?')) {
                this.deleteJob(item);
            }
        },
        toggleDone(item) {
            this.toggle(item)
        },
        isDone(item) {
            if(item.done === true) {
                return "Выполнено"
            } else {
                return "Не выполнено"
            }
        }
    },
    computed: {
        ...mapGetters(['getJobs'])
    },
    mounted() {
        this.display();
    }
}
</script>

<style scoped>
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

.create-btn {
    background-color: lightblue;
}

</style>