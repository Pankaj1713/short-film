import React from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import Button from "../../button";

const LogoutModal = ({ openLogoutModal, toggleModal, handleLogout }) => {
  return (
    <Dialog
      open={openLogoutModal}
      handler={toggleModal}
      className="rounded-2xl bg-white p-4 max-w-md w-full"
    >
      <DialogHeader className="text-xl font-semibold text-gray-800">
        Confirm Logout
      </DialogHeader>

      <DialogBody className="text-gray-600">
        Are you sure you want to log out?
      </DialogBody>

      <DialogFooter className="flex justify-end gap-3">
        <Button variant="secondary" onClick={toggleModal}>
          No
        </Button>
        <Button variant="primary" onClick={handleLogout}>
          Yes
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default LogoutModal;
