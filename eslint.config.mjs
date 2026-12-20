import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
    globalIgnores(["node_modules/", "dist/"]),
    js.configs.recommended,
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",
            globals: {
                SpreadsheetApp: "readonly",
                DriveApp: "readonly",
                GmailApp: "readonly",
                Logger: "readonly",
                Utilities: "readonly",
                PropertiesService: "readonly",
                HtmlService: "readonly",
                LockService: "readonly",
                Sheets: "readonly",
                console: "readonly",
                // 跨檔案共用的頂層宣告（Apps Script 所有 .js 檔共用同一個全域範圍）
                Applicant: "readonly",
                validateSharedLink: "readonly",
                saveFileToDrive: "readonly",
                insertNewRow: "readonly",
                moveFileToCaseFolder: "readonly",
                sendNotificationEmail: "readonly",
            },
        },
        rules: {
            eqeqeq: "error",
            // 頂層函式由 Apps Script 或其他檔案呼叫，只檢查區域變數
            "no-unused-vars": ["warn", { vars: "local", args: "after-used" }],
            // 上方 globals 列出的跨檔案宣告不視為重複宣告
            "no-redeclare": ["error", { builtinGlobals: false }],
            "no-use-before-define": ["error", { functions: false, classes: true }],
            "prefer-const": ["warn", { destructuring: "all" }],
            "no-var": "warn",
            "no-undef": "warn",
            "no-console": "off",
            curly: ["error", "all"],
            semi: ["error", "always"],
            quotes: ["warn", "double"],
        },
    },
]);
