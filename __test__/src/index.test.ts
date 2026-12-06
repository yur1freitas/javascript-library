import { describe, expect, it } from 'vite-plus/test'

import { helloWorld } from '~/index'

describe('helloWorld', () => {
    it('deve retornar "Hello World!"', () => {
        expect(helloWorld()).toBe('Hello World!')
    })
})
