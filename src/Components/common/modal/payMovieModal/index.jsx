import React, { useState } from "react";
import { Dialog, DialogHeader, DialogBody } from "@material-tailwind/react";
import { FaPoundSign } from "react-icons/fa";
import Button from "../../button";
import { postAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { toast } from "react-toastify";
const PayMovieModal = ({ open, handleOpen, userId, fixedAmount }) => {
  const [loading, setLoading] = useState(false);
  const handlePayNow = async () => {
    setLoading(true);
    const payload = {
      uploadId: userId,
      amount: fixedAmount,
      redirectUrl: "https://theshortfilmshowcase.com/home",
    };
    try {
      const res = await postAPI(APIS.PAY_MOVIE, payload);
      const redirectLink = res?.data?.url;
      if (redirectLink) {
        window.location.href = redirectLink;
      } else {
        toast.error("Redirection link not found");
      }
      handleOpen();
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      handler={handleOpen}
      size="sm"
      className="bg-[#111] p-6 rounded-2xl text-white"
    >
      <DialogHeader className="justify-center">
        <div className="flex flex-col items-center space-y-4 w-full">
          <div className="bg-primary p-4 rounded-full">
            <FaPoundSign className="h-10 w-10 text-black" />
          </div>
          <h2 className="uppercase text-white text-3xl font-bebas">Payment</h2>
          <p className="text-white">Pay for movie submission</p>
          <p className="text-4xl text-white font-bold">
            £ {fixedAmount.toFixed(2)}
          </p>
        </div>
      </DialogHeader>
      <DialogBody>
        <Button
          variant="primary"
          onClick={handlePayNow}
          className="w-full"
          disabled={loading}
        >
          {loading ? "Paying..." : "Pay Now"}
        </Button>
      </DialogBody>
    </Dialog>
  );
};

export default PayMovieModal;
