import { makeAutoObservable } from 'mobx'
import { removeTokenValue } from '@/utils/LocalStorage'
import { CurrentUserResponse } from '@/types/api'
import { CollectionTokens } from '@/api/collections'
import { getFavorites } from '@/api/profile'

class AppStore {
    authorized?: boolean = undefined
    currentUser?: CurrentUserResponse = undefined
    token?: string = undefined
    ethPrice?: number = 0
    favoritesStore: CollectionTokens[] = []
    favoritesIds: Set<string> = new Set()

    constructor() {
        makeAutoObservable(this)
        this.hydrateStore()
    }

    loadFavorites = async () => {
        if (this.token) {
            try {
                const favorites = await getFavorites(this.token)
                this.favoritesStore = favorites
                this.favoritesIds = new Set(
                    favorites.map((favorite) => favorite.id.toString()),
                )
            } catch (error) {
                console.error('Error loading favorites:', error)
            }
        }
    }

    deleteFavorite = (id: string) => {
        this.favoritesIds.delete(id)
    }

    addFavorite = (id: string) => {
        this.favoritesIds.add(id)
    }

    setPrice = (price: number) => {
        this.ethPrice = price
    }

    setAuthorized = (authorized?: boolean) => {
        if (authorized === false) {
            removeTokenValue()
            this.setToken(undefined)
        }

        this.authorized = authorized
        this.saveState() // Save state after updating
    }

    setToken = (token?: string) => {
        this.token = token
    }

    setCurrentUser = (currentUser: CurrentUserResponse | undefined) => {
        this.currentUser = currentUser
        this.saveState() // Save state after updating
    }

    // Save state to localStorage
    saveState = () => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(
                'appStore',
                JSON.stringify({
                    authorized: this.authorized,
                    currentUser: this.currentUser,
                }),
            )
        }
    }

    // Hydrate state from localStorage
    hydrateStore = () => {
        if (typeof window !== 'undefined') {
            const savedState = localStorage.getItem('appStore')
            if (savedState) {
                const parsedState = JSON.parse(savedState)
                this.authorized = parsedState.authorized
                this.currentUser = parsedState.currentUser
            }
        }
    }
}

export const appStore = new AppStore()
