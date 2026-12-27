

	// Registrar funcoes de callback
	cm_register_object_callback('uform', uform_component_get);
	//cm_register_reply_callback('uform', uform_reply);
	cm_register_clean_callback('uform', uform_clean);
	cm_register_cleanup_callback('uform', uform_cleanup);

