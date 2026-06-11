import Vuex from "vuex"
import VuexPersistence from "vuex-persist"

const vuexLocal = new VuexPersistence({
    storage: window.localStorage
})

const store = new Vuex.Store({
    state: {
        jobs: []
    },
    getters: {
        getJobs(state) {
            return state.jobs
        },
        getJobById: (state) => (id) => {
            return state.jobs.find(item => item.id == id)
        }
    },
    mutations: {
        addJob(state, job) {
            state.jobs.push(job)
        },
        editJob(state, job) {
            state.jobs = state.jobs.filter(item => item.id != job.id)
            state.jobs.push(job)
        },
        deleteJob(state, job) {
            state.jobs = state.jobs.filter(item => item.id != job.id)
        },
        toggle(state, job) {
            state.jobs = state.jobs.filter(item => item.id != job.id)
            job.done = !job.done
            state.jobs.push(job)
        }
    },
    actions: {
        addJob({commit}, payload) {
            commit('addJob', payload)
        },
        editJob({commit}, payload) {
            commit('editJob', payload)
        },
        deleteJob({commit}, payload) {
            commit('deleteJob', payload)
        },
        toggle({commit}, payload) {
            commit('toggle', payload)
        }
    },
    plugins: [vuexLocal.plugin]
})

export default store