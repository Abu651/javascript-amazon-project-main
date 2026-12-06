import { getProduct} from "../../data/products.js";

describe('test suite: getProduct', () => {

  it('get the product name from the Id', () => {
    const  product3 = getProduct('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
    expect(product3.name).toEqual('Adults Plain Cotton T-Shirt - 2 Pack');
    expect(product3.priceCents).toEqual(799)
  } );

  it('doesnt get a real id', () => {
    const product3 = getProduct('not-a-product')
    expect(product3).toBeUndefined()
  })
  });
