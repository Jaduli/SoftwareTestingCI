import { expect } from "chai"
import add from "../src/add.js"


/*
* add.js, one of two pre-planned test case designs included in test plan.
* The following tests are made according to the plan.
*/

describe("addTests", () => {
    it("should return -2 with augend as 2 and addend as -4", ()=>
    {
        expect(add(2,-4)).to.equal(-2)
    })

    it("should return TypeError with invalid augend", ()=>
    {
        expect(add("kaksi",3)).to.throw(TypeError)
    })

    it("should return TypeError with invalid addend", ()=>
    {
        expect(add(2,"kolme")).to.throw(TypeError)
    })

    it("should return 6.603 with augend as 8.944 and addend as -2.341", ()=>
    {
        // Using closeTo to prevent floating-point precision error with decimals
        expect(add(8.944,-2.341)).to.be.closeTo(6.603, 0.0000001)
    })
})

/*
* The following test suite has been made with AI model GPT-6.
* 
* Prompt used:
* Add comprehensive unit tests for this JavaScript add function.
* Do not edit the function itself. Tests can fail.
*/

describe("addTestsAI", () => {
  describe("Basic addition", () => {
    it("should add two positive integers", () => {
      expect(add(6, 4)).to.equal(10)
    })

    it("should add two negative integers", () => {
      expect(add(-6, -4)).to.equal(-10)
    })

    it("should add a positive and a negative integer", () => {
      expect(add(10, -4)).to.equal(6)
    })

    it("should handle operands in reverse order", () => {
      expect(add(4, 6)).to.equal(10)
    })

    it("should add two zeros", () => {
      expect(add(0, 0)).to.equal(0)
    })
  })

  describe("Zero handling", () => {
    it("should return the first operand when the second is zero", () => {
      expect(add(5, 0)).to.equal(5)
    })

    it("should return the second operand when the first is zero", () => {
      expect(add(0, 5)).to.equal(5)
    })

    it("should handle negative zero", () => {
      expect(add(-0, 0)).to.equal(0)
    })

    it("should handle adding zero to a negative number", () => {
      expect(add(-5, 0)).to.equal(-5)
    })
  })

  describe("Decimal addition", () => {
    it("should add two decimal numbers", () => {
      expect(add(1.5, 2.5)).to.equal(4)
    })

    it("should add decimal and integer numbers", () => {
      expect(add(2.5, 3)).to.equal(5.5)
    })

    it("should add two small decimal numbers", () => {
      expect(add(0.1, 0.2)).to.be.closeTo(0.3, 0.0000001)
    })

    it("should handle negative decimal numbers", () => {
      expect(add(-1.5, -2.5)).to.equal(-4)
    })

    it("should handle decimal cancellation", () => {
      expect(add(1.25, -1.25)).to.equal(0)
    })
  })

  describe("Large and small numbers", () => {
    it("should add large numbers", () => {
      expect(add(1000000000, 2000000000)).to.equal(3000000000)
    })

    it("should add Number.MAX_SAFE_INTEGER and zero", () => {
      expect(add(Number.MAX_SAFE_INTEGER, 0))
        .to.equal(Number.MAX_SAFE_INTEGER)
    })

    it("should handle numbers close to Number.MIN_VALUE", () => {
      expect(add(Number.MIN_VALUE, 0)).to.equal(Number.MIN_VALUE)
    })

    it("should handle very small negative numbers", () => {
      expect(add(-Number.MIN_VALUE, 0)).to.equal(-Number.MIN_VALUE)
    })
  })

  describe("Special numeric values", () => {
    it("should return Infinity when adding Infinity and a finite number", () => {
      expect(add(Infinity, 5)).to.equal(Infinity)
    })

    it("should return -Infinity when adding -Infinity and a finite number", () => {
      expect(add(-Infinity, 5)).to.equal(-Infinity)
    })

    it("should return NaN when adding positive and negative Infinity", () => {
      expect(add(Infinity, -Infinity)).to.be.NaN
    })

    it("should return NaN when the first operand is NaN", () => {
      expect(add(NaN, 5)).to.be.NaN
    })

    it("should return NaN when the second operand is NaN", () => {
      expect(add(5, NaN)).to.be.NaN
    })

    it("should return NaN when both operands are NaN", () => {
      expect(add(NaN, NaN)).to.be.NaN
    })
  })

  describe("Type coercion", () => {
    it("should handle numeric strings", () => {
      expect(add("5", "3")).to.equal(8)
    })

    it("should handle a numeric string and a number", () => {
      expect(add("5", 3)).to.equal(8)
    })

    it("should handle a number and a numeric string", () => {
      expect(add(5, "3")).to.equal(8)
    })

    it("should treat null as zero", () => {
      expect(add(null, 5)).to.equal(5)
    })

    it("should handle boolean operands", () => {
      expect(add(true, true)).to.equal(2)
    })

    it("should handle false as zero", () => {
      expect(add(false, 5)).to.equal(5)
    })

    it("should return NaN for non-numeric strings", () => {
      expect(add("hello", 5)).to.be.NaN
    })

    it("should handle undefined operands", () => {
      expect(add(undefined, 5)).to.be.NaN
    })
  })

  describe("Mathematical properties", () => {
    it("should be commutative", () => {
      expect(add(7, 12)).to.equal(add(12, 7))
    })

    it("should be associative for ordinary finite numbers", () => {
      expect(add(add(2, 3), 4)).to.equal(add(2, add(3, 4)))
    })

    it("should produce the expected sum for equal operands", () => {
      expect(add(8, 8)).to.equal(16)
    })

    it("should cancel opposite operands", () => {
      expect(add(100, -100)).to.equal(0)
    })
  })

  describe("Input edge cases", () => {
    it("should handle empty strings as zero", () => {
      expect(add("", 5)).to.equal(5)
    })

    it("should handle whitespace strings as zero", () => {
      expect(add(" ", 5)).to.equal(5)
    })

    it("should handle numeric strings with decimal values", () => {
      expect(add("1.5", "2.5")).to.equal(4)
    })

    it("should handle hexadecimal numeric strings", () => {
      expect(add("0x10", 5)).to.equal(21)
    })
  })
})