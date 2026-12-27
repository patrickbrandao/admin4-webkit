

	// Registrar funcoes de callback
	cm_register_object_callback('jsmenu', jsmenu_component_get);
	cm_register_reply_callback('jsmenu', jsmenu_reply);
	cm_register_clean_callback('jsmenu', jsmenu_clean);
	cm_register_cleanup_callback('jsmenu', jsmenu_cleanup);

