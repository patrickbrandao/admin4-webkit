

	// Registrar funcoes de callback
	cm_register_object_callback('uform_input', uform_input_component_get);
	cm_register_reply_callback('uform_input', uform_input_reply);
	cm_register_clean_callback('uform_input', uform_input_clean);
	cm_register_cleanup_callback('uform_input', uform_input_cleanup);

