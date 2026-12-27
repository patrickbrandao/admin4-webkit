

	// Registrar funcoes de callback
	cm_register_object_callback('jmainmenu', jmainmenu_component_get);
	cm_register_reply_callback('jmainmenu', jmainmenu_reply);
	cm_register_clean_callback('jmainmenu', jmainmenu_clean);
	cm_register_cleanup_callback('jmainmenu', jmainmenu_cleanup);

