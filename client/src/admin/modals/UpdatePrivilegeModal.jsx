import React from "react";
import { useEffect } from "react";

const UpdatePrivilegeModal = ({
	isOpen,
	onClose,
	onUpdate,
	fetchPrivileges,
	privilegeData,
}) => {
	// Use privilegeData to set default values in your form
	useEffect(() => {
		if (privilegeData) {
			console.log(privilegeData);
			// Set your form default values here
			// Example: form.reset(privilegeData);
		}
	}, [privilegeData]);
	return <div></div>;
};

export default UpdatePrivilegeModal;
