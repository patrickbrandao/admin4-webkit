

	// Registrar funcoes de callback
	cm_register_object_callback('unotify', unotify_component_get);
	cm_register_reply_callback('unotify', unotify_reply);
	cm_register_clean_callback('unotify', unotify_clean);
	cm_register_cleanup_callback('unotify', unotify_cleanup);


