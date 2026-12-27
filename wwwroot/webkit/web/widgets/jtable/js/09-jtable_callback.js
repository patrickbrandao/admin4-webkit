

	// Registrar funcoes de callback
	cm_register_object_callback('jtable', jtable_component_get);
	cm_register_reply_callback('jtable', jtable_reply);
	cm_register_clean_callback('jtable', jtable_clean);
	cm_register_cleanup_callback('jtable', jtable_cleanup);

