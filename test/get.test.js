import { expect } from "chai"
import get from "../src/get.js"
import { potatoProduct } from "./helpers/mockData.js"

describe("getTests", () => {
    it("should return correct string for correct path", () => {
        expect(get(potatoProduct, 'product.info.name')).to.equal(potatoProduct.product.info.name)
    })

    it("should return correct string for correct path", () => {
        expect(get(potatoProduct, 'product.tags[1]')).to.equal(potatoProduct.product.tags[1])
    })

    it("should return correct number for correct path", () => {
        expect(get(potatoProduct, 'product.pricing.pricePerKg')).to.equal(potatoProduct.product.pricing.pricePerKg)
    })

    it("should return defaultValue when path does not exist", () => {
        expect(get(potatoProduct, 'product.pricing.doesNotExist', "N/A")).to.equal("N/A")
    })

    it("should return undefined when path does not exist and defaultValue is not set", () => {
        expect(get(potatoProduct, 'product.pricing.doesNotExist')).to.equal(undefined)
    })
})

// Created by Gemini 4 Hydrogen
describe("getTestsMadeByAI", () => {
    it("should get top-level and nested properties using dot notation", () => {
        const obj = { a: 1, nested: { b: { c: "hello" } } }
        expect(get(obj, "a")).to.equal(1)
        expect(get(obj, "nested.b.c")).to.equal("hello")
    })

    it("should get nested properties and array elements using array paths", () => {
        const obj = { a: [{ b: { c: 3 } }] }
        expect(get(obj, ["a", "0", "b", "c"])).to.equal(3)
        expect(get(obj, ["a", 0, "b", "c"])).to.equal(3)
    })

    it("should get array elements using bracket notation", () => {
        const obj = { items: ["first", { name: "second" }] }
        expect(get(obj, "items[0]")).to.equal("first")
        expect(get(obj, "items[1].name")).to.equal("second")
    })

    it("should handle keys containing dots directly and via bracket quotes", () => {
        const obj = { "a.b": 10, wrapper: { "x.y": 20 } }
        expect(get(obj, "a.b")).to.equal(10)
        expect(get(obj, ["a.b"])).to.equal(10)
        expect(get(obj, "wrapper['x.y']")).to.equal(20)
        expect(get(obj, 'wrapper["x.y"]')).to.equal(20)
    })

    it("should get symbol-keyed properties", () => {
        const sym = Symbol("secret")
        const obj = { [sym]: "value", nested: { [sym]: 99 } }
        expect(get(obj, [sym])).to.equal("value")
        expect(get(obj, ["nested", sym])).to.equal(99)
    })

    it("should return falsy and null values instead of defaultValue", () => {
        const obj = { zero: 0, bool: false, empty: "", nil: null, notANum: NaN }
        expect(get(obj, "zero", "default")).to.equal(0)
        expect(get(obj, "bool", "default")).to.equal(false)
        expect(get(obj, "empty", "default")).to.equal("")
        expect(get(obj, "nil", "default")).to.equal(null)
        expect(get(obj, "notANum", "default")).to.be.NaN
    })

    it("should return defaultValue when property exists with value undefined", () => {
        const obj = { a: undefined }
        expect(get(obj, "a", "fallback")).to.equal("fallback")
        expect(get(obj, "a")).to.equal(undefined)
    })

    it("should return defaultValue when path is missing, including falsy defaultValues", () => {
        const obj = { a: { b: 1 } }
        expect(get(obj, "a.c")).to.equal(undefined)
        expect(get(obj, "a.c", "fallback")).to.equal("fallback")
        expect(get(obj, "a.c", 0)).to.equal(0)
        expect(get(obj, "a.c", false)).to.equal(false)
        expect(get(obj, "a.c", null)).to.equal(null)
    })

    it("should safely handle null, undefined, or primitive intermediate values", () => {
        const obj = { a: null, b: undefined, c: 42 }
        expect(get(obj, "a.x")).to.equal(undefined)
        expect(get(obj, "a.x", "default")).to.equal("default")
        expect(get(obj, "b.x", "default")).to.equal("default")
        expect(get(obj, "c.x", "default")).to.equal("default")
    })

    it("should handle null or undefined target objects without throwing", () => {
        expect(get(null, "a.b")).to.equal(undefined)
        expect(get(null, "a.b", "default")).to.equal("default")
        expect(get(undefined, "a.b")).to.equal(undefined)
        expect(get(undefined, "a.b", "default")).to.equal("default")
    })

    it("should return undefined or defaultValue for empty paths", () => {
        const obj = { a: 1 }
        expect(get(obj, "")).to.equal(undefined)
        expect(get(obj, "", "default")).to.equal("default")
        expect(get(obj, [])).to.equal(undefined)
        expect(get(obj, [], "default")).to.equal("default")
    })

    it("should resolve inherited properties and primitive properties", () => {
        const proto = { inherited: "fromProto" }
        const obj = Object.create(proto)
        expect(get(obj, "inherited")).to.equal("fromProto")
        expect(get("abc", "length")).to.equal(3)
        expect(get("abc", "[1]")).to.equal("b")
    })
})
