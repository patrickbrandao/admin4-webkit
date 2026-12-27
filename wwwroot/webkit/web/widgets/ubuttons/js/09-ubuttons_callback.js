

	// Registrar funcoes de callback
	cm_register_object_callback('ubuttons', ubuttons_component_get);
	cm_register_reply_callback('ubuttons', ubuttons_reply);
	cm_register_clean_callback('ubuttons', ubuttons_clean);
	cm_register_cleanup_callback('ubuttons', ubuttons_cleanup);

