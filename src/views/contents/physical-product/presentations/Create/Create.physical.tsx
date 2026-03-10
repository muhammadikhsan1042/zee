import { FunctionComponent } from "react";
import { Form } from "@pensiel/supports/v1";

const CreateProduct: FunctionComponent = () => {
  return (
    <div id="zee-create-physical-product">
      <Form
        ariaTargetSubmit="zee-create-physical-product"
        onSubmit={() => {
          console.log("here");
        }}
      >
        <div className="flex justify-center">
          <div className="flex justify-center gap-4 w-3/4">
            <div className="flex flex-col min-w-[360px] flex-grow gap-2">
              <div className="bg-gray-10 w-full px-5 rounded-md">
                <h4 className="text-lg font-bold mt-3">Infomasi Umum</h4>
                <Form.TextController
                  id="zee-create-physical-product__form_title-product"
                  name="title"
                  type="text"
                  label="Nama Produk"
                  rules={{}}
                />
                <Form.TextAreaController
                  id="zee-create-physical-product__form-description-product"
                  name="description"
                  label="Deskripsi Produk"
                  rules={{}}
                />
                <Form.FileController
                  id="zee-create-physical-product__form-product-image"
                  name="images"
                  label="Gambar Produk"
                  rules={{}}
                  hint="Click or Drag to upload files"
                  preview
                />
                <Form.SelectController
                  id="zee-create-physical-product__slide-image"
                  name="slide-image"
                  label="Geser Gambar"
                  searchable
                  defaultValue={{
                    label: "Tidak Bergerak",
                    value: "none",
                  }}
                  items={[
                    {
                      label: "Tidak Bergerak",
                      value: "none",
                    },
                    {
                      label: "5 Detik",
                      value: "5",
                    },
                    {
                      label: "10 Detik",
                      value: "10",
                    },
                    {
                      label: "20 Detik",
                      value: "20",
                    },
                    {
                      label: "30 Detik",
                      value: "30",
                    },
                    {
                      label: "1 Menit",
                      value: "60",
                    },
                  ]}
                />
              </div>
              <div className="bg-gray-10 w-full px-5 rounded-md">
                <h4 className="text-lg font-bold mt-3">Kategori</h4>
                <Form.MultipleSelectController
                  id="zee-create-physical-product__prodcut-sku"
                  name="category"
                  label="Kategori"
                  searchable
                  defaultValue={[
                    {
                      label: "Makanan",
                      value: "makanan",
                    },
                    {
                      label: "Elektronik",
                      value: "electronik",
                    },
                  ]}
                  items={[
                    {
                      label: "Makanan",
                      value: "makanan",
                    },
                    {
                      label: "Elektronik",
                      value: "electronik",
                    },
                  ]}
                />
                <Form.SelectController
                  id="zee-create-physical-product__prodcut-sku"
                  name="categorys"
                  label="Kategori"
                  searchable
                  items={[
                    {
                      label: "Makanan",
                      value: "makanan",
                    },
                    {
                      label: "Elektronik",
                      value: "electronik",
                    },
                  ]}
                />
              </div>
            </div>
            <div className="flex flex-col w-2/5 min-w-[360px] gap-2">
              <div className="bg-gray-10 w-full px-5 rounded-md">
                <h4 className="text-lg font-bold mt-3">Harga</h4>
                <Form.CurrencyController
                  id="zee-create-physical-product__product-price"
                  name="price"
                  label="Harga Produk"
                />
                <Form.CurrencyController
                  id="zee-create-physical-product__promo-price"
                  name="promo-price"
                  label="Harga Promo"
                />
              </div>
              <div className="bg-gray-10 w-full px-5 rounded-md">
                <h4 className="text-lg font-bold mt-3">Manajemen Stok</h4>
                <Form.TextController
                  id="zee-create-physical-product__prodcut-sku"
                  type="text"
                  name="sku"
                  label="SKU (Stock Keeping Unit)"
                />
                <Form.NumberController
                  id="zee-create-physical-product__product-quantity"
                  name="quantity"
                  label="Jumlah Tersedia"
                />
                <Form.NumberController
                  id="zee-create-physical-product__minimum-purchase"
                  name="minimum-purchase"
                  label="Minimum Pembelian"
                />
              </div>
            </div>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default CreateProduct;
