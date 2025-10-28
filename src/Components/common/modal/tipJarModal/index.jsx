import React, { useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import { FaPoundSign } from "react-icons/fa";
import Button from "../../button";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { postAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { toast } from "react-toastify";

const TipJarModal = ({ open, handleOpen, userId, uploadId }) => {
  const [isCustomActive, setIsCustomActive] = useState(false);
  const amounts = [1, 2, 3, 4];

  const validationSchema = Yup.object().shape({
    amount: Yup.number()
      .typeError("Amount must be a number")
      .required("Amount is required")
      .positive("Amount must be greater than 0"),
  });

  const handleAmountClick = (amount, setFieldValue) => {
    setIsCustomActive(false);
    setFieldValue("amount", amount);
  };

  const handleCustomClick = (setFieldValue) => {
    setIsCustomActive(true);
    setFieldValue("amount", "");
  };

  const handlePayNow = async (values, { setSubmitting }) => {
    const payload = {
      userId,
      uploadId,
      amount: values.amount,
      redirectUrl: "https://theshortfilmshowcase.com/success",
    };
    try {
      const res = await postAPI(APIS.TIP_JAR, payload);
      const redirectLink = res?.data?.url;

      if (redirectLink) {
        window.open(redirectLink, "_blank");
      } else {
        toast.error("Redirection link not found");
      }
      handleOpen();
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      handler={handleOpen}
      size="sm"
      className="bg-[#111] p-6 rounded-2xl text-white"
    >
      <Formik
        initialValues={{ amount: "" }}
        validationSchema={validationSchema}
        onSubmit={handlePayNow}
      >
        {({ setFieldValue, values, errors, touched, isSubmitting }) => (
          <Form>
            <DialogHeader className="justify-center">
              <div className="flex flex-col items-center space-y-4 w-full">
                <div className="bg-primary p-4 rounded-full">
                  <FaPoundSign className="h-10 w-10 text-black" />
                </div>
                <h2 className="uppercase text-2xl sm:text-3xl md:text-5xl text-white font-bebas mb-2">
                  Tip Jar
                </h2>
                <p className="text-paragraphColor text-base">
                  Tip the filmmaker
                </p>

                {values.amount && (
                  <p className="text-sm text-white/80 mt-2">
                    Tip £{values.amount}! 90% goes directly to the filmmaker.
                  </p>
                )}
              </div>
            </DialogHeader>

            <DialogBody>
              <div className="flex flex-wrap gap-3 justify-center my-4">
                {amounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    className={`px-6 py-2 rounded-full border transition-all ${
                      !isCustomActive && Number(values.amount) === amount
                        ? "bg-primary text-white border-primary"
                        : "border-primary text-white"
                    }`}
                    onClick={() => handleAmountClick(amount, setFieldValue)}
                  >
                    £ {amount}
                  </button>
                ))}
                <button
                  type="button"
                  className={`px-6 py-2 rounded-full border transition-all ${
                    isCustomActive
                      ? "bg-primary text-white border-primary"
                      : "border-primary text-white"
                  }`}
                  onClick={() => handleCustomClick(setFieldValue)}
                >
                  Custom
                </button>
              </div>

              <div>
                <Field
                  name="amount"
                  type="number"
                  placeholder="Enter amount"
                  className={`w-full px-4 py-2 bg-bgGray border text-paragraphColor rounded-md focus:outline-none transition ${
                    isCustomActive
                      ? errors.amount && touched.amount
                        ? "border-red-500"
                        : "border-borderColor"
                      : "opacity-50 cursor-not-allowed border-borderColor"
                  }`}
                  disabled={!isCustomActive}
                />
                <ErrorMessage
                  name="amount"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            </DialogBody>

            <DialogFooter className="justify-center">
              <Button
                type="submit"
                className="w-full"
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Paying..." : "Pay Now"}
              </Button>
            </DialogFooter>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default TipJarModal;

// import React, { useState } from "react";
// import {
//   Dialog,
//   DialogHeader,
//   DialogBody,
//   DialogFooter,
// } from "@material-tailwind/react";
// import { FaPoundSign } from "react-icons/fa";
// import Button from "../../button";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { postAPI } from "../../../../api/services";
// import { APIS } from "../../../../api/endPoints";
// import { toast } from "react-toastify";
// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

// const TipJarModal = ({ open, handleOpen, userId }) => {
//   const [isCustomActive, setIsCustomActive] = useState(false);

//   const stripe = useStripe();
//   const elements = useElements();

//   const amounts = [1, 2, 3, 4];

//   const validationSchema = Yup.object().shape({
//     amount: Yup.number()
//       .typeError("Amount must be a number")
//       .required("Amount is required")
//       .positive("Amount must be greater than 0"),
//   });

//   const handleAmountClick = (amount, setFieldValue) => {
//     setIsCustomActive(false);
//     setFieldValue("amount", amount);
//   };

//   const handleCustomClick = (setFieldValue) => {
//     setIsCustomActive(true);
//     setFieldValue("amount", "");
//   };

//   const handlePayNow = async (values, { setSubmitting }) => {
//     const payload = {
//       userId,
//       amount: values.amount,
//     };

//     try {
//       const res = await postAPI(APIS.TIP_JAR, payload);
//       const clientSecret = res?.data?.paymentIntent;

//       if (!stripe || !elements || !clientSecret) {
//         toast.error("Stripe not initialized or missing data");
//         return;
//       }

//       const cardElement = elements.getElement(CardElement);

//       const result = await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//           card: cardElement,
//         },
//       });

//       if (result.error) {
//         toast.error(result.error.message);
//       } else if (result.paymentIntent.status === "succeeded") {
//         toast.success("Payment successful!");
//         handleOpen();
//       }
//     } catch (err) {
//       toast.error("Payment failed. Try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Dialog
//       open={open}
//       handler={handleOpen}
//       size="sm"
//       className="bg-[#111] p-6 rounded-2xl text-white"
//     >
//       <DialogHeader className="justify-center">
//         <div className="flex flex-col items-center space-y-4 w-full">
//           <div className="bg-primary p-4 rounded-full">
//             <FaPoundSign className="h-10 w-10 text-black" />
//           </div>
//           <h2 className="uppercase text-2xl sm:text-3xl md:text-5xl text-white font-bebas mb-6">
//             Tip Jar
//           </h2>
//           <p className="text-paragraphColor text-base">Tip the filmmaker</p>
//         </div>
//       </DialogHeader>

//       <Formik
//         initialValues={{ amount: "" }}
//         validationSchema={validationSchema}
//         onSubmit={handlePayNow}
//       >
//         {({ setFieldValue, values, errors, touched, isSubmitting }) => (
//           <Form>
//             <DialogBody>
//               <div className="flex flex-wrap gap-3 justify-center my-4">
//                 {amounts.map((amount) => (
//                   <button
//                     key={amount}
//                     type="button"
//                     className={`px-6 py-2 rounded-full border transition-all ${
//                       !isCustomActive && Number(values.amount) === amount
//                         ? "bg-primary text-white border-primary"
//                         : "border-primary text-white"
//                     }`}
//                     onClick={() => handleAmountClick(amount, setFieldValue)}
//                   >
//                     £ {amount}
//                   </button>
//                 ))}
//                 <button
//                   type="button"
//                   className={`px-6 py-2 rounded-full border transition-all ${
//                     isCustomActive
//                       ? "bg-primary text-white border-primary"
//                       : "border-primary text-white"
//                   }`}
//                   onClick={() => handleCustomClick(setFieldValue)}
//                 >
//                   Custom
//                 </button>
//               </div>

//               <div>
//                 <Field
//                   name="amount"
//                   type="number"
//                   placeholder="Enter amount"
//                   className={`w-full px-4 py-2 bg-bgGray border text-paragraphColor rounded-md focus:outline-none transition ${
//                     isCustomActive
//                       ? errors.amount && touched.amount
//                         ? "border-red-500"
//                         : "border-borderColor"
//                       : "opacity-50 cursor-not-allowed border-borderColor"
//                   }`}
//                   disabled={!isCustomActive}
//                 />
//                 <ErrorMessage
//                   name="amount"
//                   component="div"
//                   className="text-red-500 text-sm mt-1"
//                 />
//               </div>

//               <div className="mt-4">
//                 <label className="block text-sm mb-2 text-white">
//                   Card Details
//                 </label>
//                 <div className="p-3 border border-borderColor bg-bgGray rounded-md">
//                   <CardElement
//                     options={{ style: { base: { color: "#fff" } } }}
//                   />
//                 </div>
//               </div>
//             </DialogBody>

//             <DialogFooter className="justify-center">
//               <Button
//                 type="submit"
//                 className="w-full"
//                 variant="primary"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? "Paying..." : "   Pay Now"}
//               </Button>
//             </DialogFooter>
//           </Form>
//         )}
//       </Formik>
//     </Dialog>
//   );
// };

// export default TipJarModal;
