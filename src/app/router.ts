import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../features/home/HomeView.vue'
import LibraryView from '../features/library/LibraryView.vue'
import RoutineCreateView from '../features/routine-generator/RoutineCreateView.vue'
import WorkReaderView from '../features/reader/WorkReaderView.vue'
import BabyProfileView from '../features/settings/BabyProfileView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/create/routine', name: 'routine-create', component: RoutineCreateView },
    { path: '/settings/profile', name: 'baby-profile', component: BabyProfileView },
    { path: '/library', name: 'library', component: LibraryView },
    { path: '/works/:id', name: 'work-reader', component: WorkReaderView },
  ],
})
