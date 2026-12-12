import { describe, expect, it } from "vite-plus/test";
import { Matrix4 } from "../../src/math/matrix4.ts";

describe("constructor", () => {
  it("creates a Float32Array with 16 elements", () => {
    const matrix = new Matrix4();

    expect(matrix.elements).toBeInstanceOf(Float32Array);
    expect(matrix.elements.length).toBe(16);
  });

  it("initializes the matrix to the identity matrix", () => {
    const matrix = new Matrix4();

    // oxfmt-ignore
    const expected = new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1,
    ]);

    expect(matrix.elements).toEqual(expected);
  });
});

describe("identity()", () => {
  it("resets the matrix to the identity matrix", () => {
    const matrix = new Matrix4();

    matrix.elements.fill(2);
    matrix.identity();

    // oxfmt-ignore
    const expected = new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1,
    ]);

    expect(matrix.elements).toEqual(expected);
  });

  it("returns the current matrix instance", () => {
    const matrix = new Matrix4();
    const result = matrix.identity();

    expect(matrix).toBe(result);
  });
});

describe("copy()", () => {
  it("copies all elements from another matrix", () => {
    const source = new Matrix4();
    const target = new Matrix4();

    for (let index = 0; index < source.elements.length; index++) {
      source.elements[index] = index + 1;
    }

    target.elements.fill(2);
    target.copy(source);

    expect(source.elements).toEqual(target.elements);
  });

  it("accepts a matrix-like object", () => {
    // oxfmt-ignore
    const source = {
      elements: new Float32Array([
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1,
      ])
    };
    const target = new Matrix4();

    for (let index = 0; index < source.elements.length; index++) {
      source.elements[index] = index + 1;
    }

    target.elements.fill(2);
    target.copy(source);

    expect(source.elements).toEqual(target.elements);
  });

  it.todo("does not modify the source matrix");

  it.todo("preserves the existing elements array");

  it.todo("returns the current matrix instance");
});

describe("clone()", () => {
  it.todo("creates an independent copy with the same elements");

  it.todo("does not modify the original when the clone is changed");
});

describe("multiply()", () => {
  it.todo("leaves the matrix unchanged when multiplied by the identity matrix");

  it.todo("produces the other matrix when the identity matrix is multiplied by it");

  it.todo("multiplies two matrices using the correct multiplication order");

  it.todo("handles multiplication with the same matrix instance");

  it.todo("modifies the current matrix in place");

  it.todo("returns the current matrix instance");
});

describe("setTranslation()", () => {
  it.todo("sets the translation components to the provided values");

  it.todo("replaces the existing translation components");

  it.todo("preserves the other matrix elements");

  it.todo("preserves the homogeneous component");

  it.todo("accepts negative translation values");

  it.todo("returns the current matrix instance");
});
