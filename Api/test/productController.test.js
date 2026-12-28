import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { Op } from "sequelize";
import { getProducts } from "../Controllers/productController.js";
import { Product } from "../Models/index.js";

const originalFindAndCountAll = Product.findAndCountAll;
let findOptions;

const createResponse = () => ({
  statusCode: 200,
  body: undefined,
  status(statusCode) {
    this.statusCode = statusCode;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

describe("getProducts", () => {
  afterEach(() => {
    Product.findAndCountAll = originalFindAndCountAll;
    findOptions = undefined;
  });

  it("returns a default-sized first page and pagination metadata", async () => {
    Product.findAndCountAll = async (options) => {
      findOptions = options;
      return { count: 13, rows: [{ id: 21, name: "Tomatoes" }] };
    };
    const response = createResponse();

    await getProducts({ query: {} }, response);

    assert.equal(findOptions.limit, 12);
    assert.equal(findOptions.offset, 0);
    assert.deepEqual(response.body.pagination, {
      page: 1,
      limit: 12,
      total: 13,
      totalPages: 2,
    });
    assert.equal(response.body.products[0]._id, 21);
  });

  it("applies requested page and product filters", async () => {
    Product.findAndCountAll = async (options) => {
      findOptions = options;
      return { count: 0, rows: [] };
    };
    const response = createResponse();

    await getProducts({
      query: {
        page: "3",
        limit: "10",
        search: "  tomato ",
        minPrice: "5",
        maxPrice: "25",
        category: "Vegetables",
        sellerId: "7",
      },
    }, response);

    assert.equal(findOptions.limit, 10);
    assert.equal(findOptions.offset, 20);
    assert.equal(findOptions.where.category, "Vegetables");
    assert.equal(findOptions.where.sellerId, "7");
    assert.equal(findOptions.where.name[Op.like], "%tomato%");
    assert.equal(findOptions.where.price[Op.gte], 5);
    assert.equal(findOptions.where.price[Op.lte], 25);
  });

  it("caps page size and rejects invalid pagination parameters", async () => {
    Product.findAndCountAll = async (options) => {
      findOptions = options;
      return { count: 0, rows: [] };
    };
    const cappedResponse = createResponse();

    await getProducts({ query: { page: "2", limit: "250" } }, cappedResponse);

    assert.equal(findOptions.limit, 100);
    assert.equal(findOptions.offset, 100);

    const invalidResponse = createResponse();
    findOptions = "not-called";
    await getProducts({ query: { page: "0" } }, invalidResponse);

    assert.equal(invalidResponse.statusCode, 400);
    assert.equal(findOptions, "not-called");
  });
});
