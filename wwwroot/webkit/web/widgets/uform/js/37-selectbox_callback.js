

	// Registrar funcoes de callback
	cm_register_object_callback('uform_select', uform_select_component_get);
	cm_register_reply_callback('uform_select', uform_select_reply);
	cm_register_clean_callback('uform_select', uform_select_clean);
	cm_register_cleanup_callback('uform_select', uform_select_cleanup);

