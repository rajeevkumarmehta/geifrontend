import React from "react";
import QRCode from "qrcode.react";
//@ts-ignore
const Qrcode = ({ data }) => {
  return (
    <>
      <QRCode value={data} />
    </>
  );
};

export default Qrcode;
