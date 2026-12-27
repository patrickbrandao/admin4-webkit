
	// Registrar funcoes de callback
	cm_register_object_callback('jstab', jstab_component_get);
	cm_register_reply_callback('jstab', jstab_reply);
	cm_register_clean_callback('jstab', jstab_clean);
	cm_register_cleanup_callback('jstab', jstab_cleanup);

	cm_register_object_callback('jstab_tabs', jstab_tabs_component_get);
	cm_register_reply_callback('jstab_tabs', jstab_tabs_reply);
	cm_register_clean_callback('jstab_tabs', jstab_tabs_clean);
	cm_register_cleanup_callback('jstab_tabs', jstab_tabs_cleanup);

