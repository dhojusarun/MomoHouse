import React from "react";
import { useLocation } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import CryptoJS from "crypto-js";
import Button from "../components/Common/Button";

function Payment() {
  const location = useLocation();
  const totalPrice = location.state;
  const transaction_uuid = uuidv4();
  const message = `total_amount=${totalPrice},transaction_uuid=${transaction_uuid},product_code=EPAYTEST`;
  let hash = CryptoJS.HmacSHA256(message, "8gBm/:&EnhH.1/q");
  let signature = CryptoJS.enc.Base64.stringify(hash);
  return (
    <div className="bg-gray-100 w-fit p-5 m-auto items-end flex justify-center gap-x-5">
      <form
        className="bg-white p-2"
        action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
        method="POST"
      >
        <input
          type="hidden"
          id="amount"
          name="amount"
          value={totalPrice}
          required
        />
        <input
          type="hidden"
          id="tax_amount"
          name="tax_amount"
          value="0"
          required
        />
        <input
          type="hidden"
          id="total_amount"
          name="total_amount"
          value={totalPrice}
          required
        />
        <input
          type="hidden"
          id="transaction_uuid"
          name="transaction_uuid"
          value={transaction_uuid}
          required
        />
        <input
          type="hidden"
          id="product_code"
          name="product_code"
          value="EPAYTEST"
          required
        />
        <input
          type="hidden"
          id="product_service_charge"
          name="product_service_charge"
          value="0"
          required
        />
        <input
          type="hidden"
          id="product_delivery_charge"
          name="product_delivery_charge"
          value="0"
          required
        />
        <input
          type="hidden"
          id="success_url"
          name="success_url"
          value="http://localhost:5173/success"
          required
        />
        <input
          type="hidden"
          id="failure_url"
          name="failure_url"
          value="http://localhost:5173/failure"
          required
        />
        <input
          type="hidden"
          id="signed_field_names"
          name="signed_field_names"
          value="total_amount,transaction_uuid,product_code"
          required
        />
        <input
          type="hidden"
          id="signature"
          name="signature"
          value={signature}
          required
        />
        <h1 className="text-4xl relative left-20  font-bold text-orange-600">
          Rs.{totalPrice}
        </h1>
        <input
          className="bg-green-700  rounded-4xl text-white  p-4 w-48"
          value="Pay Via Esewa"
          type="submit"
        />
      </form>

      <Button color="yellow" width="200px" hight="56px">
        Back
      </Button>
    </div>
  );
}

export default Payment;
