import { FunctionComponent } from "react";
import { Link, Proponent } from "@shared/components";
import { ROUTES } from "@shared/static/abstracts";

const ActionProduct: FunctionComponent = () => (
  <Proponent.Action>
    <Link
      id="create-product-button"
      to={ROUTES.PRODUCT.PHYSICAL.CREATE}
      color="blue"
    >
      Create Product
    </Link>
  </Proponent.Action>
);

export default ActionProduct;
