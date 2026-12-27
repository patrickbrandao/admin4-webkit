

	// Registrar funcoes de callback
	cm_register_object_callback('jline', jline_component_get);
	cm_register_reply_callback('jline', jline_reply);
	cm_register_clean_callback('jline', jline_clean);
	cm_register_cleanup_callback('jline', jline_cleanup);

