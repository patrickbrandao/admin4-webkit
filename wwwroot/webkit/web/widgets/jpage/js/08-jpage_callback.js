

	// Registrar funcoes de callback
	cm_register_object_callback('jpage', jpage_component_get);
	cm_register_reply_callback('jpage', jpage_reply);
	cm_register_clean_callback('jpage', jpage_clean);
	cm_register_cleanup_callback('jpage', jpage_cleanup);

