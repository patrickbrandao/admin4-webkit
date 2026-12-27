

	// Registrar funcoes de callback
	cm_register_object_callback('jwtable', jwtable_component_get);
	cm_register_reply_callback('jwtable', jwtable_reply);
	cm_register_clean_callback('jwtable', jwtable_clean);
	cm_register_cleanup_callback('jwtable', jwtable_cleanup);

