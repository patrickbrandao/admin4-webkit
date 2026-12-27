

	// Registrar funcoes de callback
	cm_register_object_callback('glib', glib_component_get);
	cm_register_reply_callback('glib', glib_reply);
	cm_register_clean_callback('glib', glib_clean);
	cm_register_cleanup_callback('glib', glib_cleanup);


