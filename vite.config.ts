import { defineConfig } from 'vite-plus'

export default defineConfig({
    staged: {
        '*': 'vp check --fix'
    },
    pack: {
        outDir: 'dist',
        entry: ['./src/index.ts'],
        clean: true,
        dts: true,
        minify: true,
        exports: true,
        format: 'esm',
        target: 'esnext'
    },
    test: {
        include: ['__test__/**/*.test.ts'],
        coverage: {
            reporter: 'text'
        },
        alias: {
            '~': './src/'
        }
    },
    fmt: {
        semi: false,
        singleQuote: true,
        jsxSingleQuote: true,
        quoteProps: 'consistent',
        tabWidth: 4,
        printWidth: 80,
        endOfLine: 'lf',
        trailingComma: 'none',
        sortImports: {
            order: 'desc',
            groups: [
                'style',
                'type-builtin',
                'builtin',
                'type-external',
                'external',
                'type-internal',
                'internal',
                ['type-parent', 'type-sibling'],
                ['parent', 'sibling']
            ]
        },
        ignorePatterns: ['*-lock.{yaml,json}']
    },
    lint: {
        plugins: ['oxc', 'typescript', 'unicorn'],
        options: { typeAware: true, typeCheck: true },
        rules: {
            'typescript/consistent-type-imports': [
                'warn',
                {
                    prefer: 'type-imports',
                    fixStyle: 'separate-type-imports'
                }
            ],
            'typescript/consistent-type-exports': [
                'warn',
                {
                    fixMixedExportsWithInlineTypeSpecifier: true
                }
            ]
        },
        env: {},
        globals: {},
        settings: {},
        ignorePatterns: []
    }
})
