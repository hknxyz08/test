var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
var obj = null;
try { obj = JSON.parse($response.body || "{}"); } catch (e) { obj = null; }

if (obj === null || typeof obj !== "object") {
  $done({});
} else {
  if (/locket/i.test(ua) || obj.entries || obj.state) {
    obj.Attention = "Chúc mừng bạn! Vui lòng không sử dụng chúng dưới mục đích thương mại!";
    obj.entries = obj.entries || {};
    if (obj.state !== "UPDATE") { obj.state = "UPDATE"; }

    // 1. Gold, Feature Gates & Paywall
    Object.assign(obj.entries, {
      feature_gates: JSON.stringify({
        app_icon_picker: "enabled",
        camera_roll: "enabled",
        camera_theme: "enabled",
        locket_views: "enabled",
        long_captions: "enabled",
        longer_video: "enabled",
        unlimited_friends: "enabled",
        priority_support: "enabled",
        profile_badge: "enabled",
        remove_ads: "enabled",
        video: "enabled",
        custom_widget_frames: "enabled",
        streak_recovery: "enabled"
      }),
      upsell_features: JSON.stringify({
        app_icon_picker: true,
        camera_roll: true,
        camera_theme: true,
        locket_views: true,
        remove_ads: true,
        custom_widget_frames: true
      }),
      paywall_presentation_config: JSON.stringify({
        uid: "paywall_testflight",
        onboarding: false,
        after_sent_moment: false,
        on_foreground: false,
        interval: 2592000,
        profile_banner: true
      }),
      android_subscribe_gold_button_enabled: "false",
      profile_badge_visible: "true",
      lunar_new_year_app_icon_enabled: "true"
    });

    // 2. Chặn quảng cáo & Sentry
    Object.assign(obj.entries, {
      history_ads_mode: "off",
      history_ads_prefetch_count: "0",
      history_ads_prefetch_immediate: "false",
      history_ads_prefetch_reroute: "false",
      history_ads_dynamic_insertion: "false",
      history_ads_refresh_prefetch_on_foreground: "false",
      history_ads_floor_price: "0",
      history_ads_floor_price_att: "0",
      history_ad_log_displayed_on_background: "false",
      history_ads_debug_menu: "false",
      sentry_sample_rate: "0",
      sentry_network_tracing: "false",
      sentry_performance_tracking: "false",
      sentry_trace_sample_rate: "0",
      sentry_profiles_sample_rate: "0"
    });

    // 3. Camera, Video, Filters & Upload
    Object.assign(obj.entries, {
      camera: JSON.stringify({
        gold_max_duration: 60.0,
        goldMaxDuration: 60.0,
        max_duration: 60.0,
        maxDuration: 60.0,
        ultra_wide: true,
        ultraWide: true,
        volume_button: true,
        volumeButton: true,
        flash_button: true,
        telephoto: true,
        srgb: true,
        lanczos: true,
        quality_mbps: 0.6,
        qualityMbps: 0.6
      }),
      camera_roll: JSON.stringify({
        gold_max_duration: 30.0,
        goldMaxDuration: 30.0,
        video_max_duration: 30.0,
        videoMaxDuration: 30.0,
        max_duration: 30.0,
        maxDuration: 30.0,
        trim_max_duration: 30.0,
        trimMaxDuration: 30.0,
        camera_roll_max_duration: 30.0,
        quality_mbps: 0.6,
        qualityMbps: 0.6,
        flash_button: true
      }),
      live_photos: JSON.stringify({
        capture: true,
        video: true,
        viewing: true,
        catch_up: true,
        widget_looping_mode: "never"
      }),
      camera_filter_config: JSON.stringify({
        allows_custom_filters: true,
        show_filter_button: true,
        sheet_enabled: true,
        open_sheet_immediately: true,
        sheet_filters: [
          { title: { en: "Goofy" }, filter_ids: ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows"] },
          { title: { en: "Looks" }, filter_ids: ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces", "bye_brows"] },
          { title: { en: "Celebrate" }, filter_ids: ["slimed", "princess", "disco_lights", "cash_money", "happy_birthday"] },
          { title: { en: "Cute" }, filter_ids: ["cutesy", "sticker_face", "flower_crown", "love_bug"] },
          { title: { en: "Costumes" }, filter_ids: ["wedding", "cowboy_cowgirl", "giraffe", "clown"] },
          { title: { en: "Holidays" }, filter_ids: ["easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun", "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"] }
        ],
        picker_filters: [
          "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
          "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns",
          "tatted", "mohawk", "braces", "slimed", "princess",
          "disco_lights", "cash_money", "happy_birthday", "cutesy", "sticker_face",
          "flower_crown", "love_bug", "wedding", "cowboy_cowgirl", "giraffe",
          "clown", "easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun",
          "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"
        ]
      }),
      ai_stickers: "true",
      ai_stickers_enabled: "true",
      ai_filter_upsell: "false",
      stickers_feature_enabled: "true",
      stickers_enabled: "true",
      camera_stickers: "true",
      camera_stickers_enabled: "true",
      camera_sticker_button_enabled: "true",
      camera_filter_storage_bucket: "gs://locket-filters",
      camera_filter_fetch_cache_max_age_seconds: "0",
      camera_roll_preview_enabled: "true",
      camera_roll_video_enabled: "true",
      camera_roll_video_upload_enabled: "true",
      internal_camera_roll_video_upload_enabled: "true",
      longer_camera_roll_videos_enabled: "true",
      video_sound_enabled: "true",
      microphone_enabled: "true",
      camera_microphone_enabled: "true",
      audio_session_deactivation_enabled: "true",
      zoom_enabled: "true",
      upload_main: "false",
      upload_main_image_quality: "0.6",
      upload_main_image_size: "1440",
      upload_thumbnail_image_quality: "0.8",
      upload_thumbnail_image_size: "1020"
    });

    // 4. Bạn bè & Giới hạn
    Object.assign(obj.entries, {
      max_friends_count: "999999999",
      friend_limit_mode: "0",
      soft_friend_limit_threshold_count: "999999999",
      show_friend_limit_on_cam: "false",
      signup_max_friends_count: "999999999",
      celebrity_inbox_limit: "999999999",
      celebrity_inbox_enabled: "true",
      celebrity_vip_qr_redemption_enabled: "true",
      friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
      new_friends_monitoring_enabled: "true",
      improved_friend_suggestions: "true",
      show_friend_suggestions_by_default: "true",
      emoji_friend_suggestions: "true",
      hide_friends_enabled: "true",
      hide_invite_links: "false",
      show_all_contacts: "true",
      show_no_friends_bottom_sheet: "false",
      signup_allow_skip_add_friends: "true",
      signup_custom_profile_picture: "true",
      user_data_export_enabled: "true",
      username_suggestions_enabled: "true"
    });

    // 5. Moments, Streak, Chat & Full Cờ Camera/Filter
    try {
      var streak = JSON.parse(obj.entries.streak_config || "{}");
      streak.minimum_recovery_count = 0;
      streak.minimum_display_count = 0;
      obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
      moment_views_enabled: "true",
      moment_views_v2: "true",
      record_moment_views: "true",
      notify_moment_views: "true",
      get_moment_views_as_cloud_function: "true",
      moment_reactions_v2: "true",
      chat_reactions_enabled: "true",
      conversation_reactions: "true",
      typing_indicators_enabled: "true",
      unsend_message_enabled: "true",
      reply_prototype_enabled: "true",
      messages_integration: "true",
      conversations_enabled: "true",
      fetch_moments_in_conversation: "true",
      hide_chat_button: "false",
      groups_enabled: "true",
      groups_feature_mode: "enabled",
      camera_filter: "true",
      camera_filters_enabled: "true",
      camera_filter_enabled: "true",
      camera_filter_sheet_enabled: "true",
      chat_hyperlink_enabled_mode: "always_enabled",
      send_to_self_only_mode: "always_enabled",
      time_travel_rewind_v2_enabled: "true",
      conversation_drafts_enabled: "true",
      calendar_delete_moment_enabled: "true",
      calendar_rewind_enabled: "true",
      locket_yearbook_story_sharing_encouraged: "true",
      rollcall_enabled: "true",
      rollcall_comment_actions: "true",
      rollcall_profile_button: "true",
      rollcall_prompt_export_after_share: "true",
      rollcall_profile_memories_enabled: "true",
      capture_classification_config: JSON.stringify({
        detection: true,
        debug_caption: false,
        expanded_sheet_legacy_support: true,
        display_reaction_suggestions: true
      })
    });

    // 6. Widget, Cache & Storage
    Object.assign(obj.entries, {
      widget_frame_event_max_images: "5",
      android_widget_frame_event_enabled: "true",
      widget_badge_enabled: "true",
      widget_badge_v2: "true",
      widget_stale_state_enabled: "false",
      widget_last_sent_indicator: "false",
      widget_sync_token_reload_mode: "clearTokenNever",
      widget_frame_event: JSON.stringify({
        uid: "midautumn_2026",
        url: "https://i.ibb.co/RTm5P1n9/kitty-1.png",
        use_local_time_zone: true,
        placement: "below",
        start_at: "2020-01-01T00:00:00",
        end_at: "2099-12-31T23:59:59"
      }),
      custom_profile_pics: "true",
      profile_menu_v2_enabled: "true",
      cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
      cdn_domain_replacements_video: "true",
      storage_bucket: "gs://locket-img",
      storage_bucket_video: "gs://locket-video",
      image_fetch_cache: "true",
      image_cache_use_shared: "true",
      use_doc_dir_for_image_cache: "true",
      get_latest_moment_v2: "true",
      fetch_users_from_cloud_function: "true",
      refresh_interval: "60",
      firestore_refresh_v2: "true",
      firestore_refresh_v3: "true",
      beta_features_enabled: "true",
      join_testflight_enabled: "true",
      use_thumbnails_for_sharing: "true",
      use_thumbnails_in_timeline: "true"
    });

    // 7. Captions cơ bản + Cơm chó & Gen Z
    Object.assign(obj.entries, {
      overlay_navigator_enabled: "true",
      overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
      captions_enabled: "true",
      music_caption_enabled: "true",
      music_caption_song_preview_enabled: "true",
      link_caption_enabled: "true",
      link_caption_link_enabled: "true",
      links_enabled: "true",
      link_enabled_mode: "enabled",
      overlays_send_enabled: "true",
      overlays_config: JSON.stringify({ legacy_captions_enabled: true, send_enabled: true, view_enabled: true }),
      overlay_items: JSON.stringify([
        {
          section: "🎨 General",
          items: [
            { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
            { overlay_id: "caption:link", source: "local", caption: { type: "link" } },
            { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
            { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
            { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
            { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
            { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
            { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
            { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
            { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
            { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
            { overlay_id: "caption:quote", source: "local", caption: { type: "quote" } },
            { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" } },
            { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } }
          ]
        },
        {
          section: "🎨 Tình yêu & Cơm chó 💕",
          items: [
            { overlay_id: "caption:em_nho_anhh", source: "remote", caption: { background: { colors: ["#FF6B81", "#FF8E9E", "#FFB3C6"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "em nhớ anhh", text_color: "#8C1938", type: "static_content" } },
            { overlay_id: "caption:i_love_you", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "i love you", text_color: "#8A304F", type: "static_content" } },
            { overlay_id: "caption:yeu_cuc_dang", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9", "#F6E5D2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "yêu cục dàng", text_color: "#754454", type: "static_content" } },
            { overlay_id: "caption:baby_love", source: "remote", caption: { background: { colors: ["#FFB6C1", "#FF69B4", "#FF1493"] }, icon: { data: "🧸", type: "emoji" }, max_lines: 1, text: "Baby Love 💖", text_color: "#FFFFFFE6", type: "static_content" } },
            { overlay_id: "caption:muon_duoc_om", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🫂", type: "emoji" }, max_lines: 1, text: "Muốn được ôm", text_color: "#FFFFFF", type: "static_content" } }
          ]
        },
        {
          section: "🎨 Gen Z & Xéo xắt 💅",
          items: [
            { overlay_id: "caption:feeling_cute", source: "remote", caption: { background: { colors: ["#F8BBD0", "#E91E63"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling Cute", text_color: "#FFFFFFE5", type: "static_content" } },
            { overlay_id: "caption:hom_nay_slay", source: "remote", caption: { background: { colors: ["#C5B5E8", "#DDD0F2", "#F0C9DD"] }, icon: { type: "sf_symbol", data: "sparkles", color: "#514368" }, max_lines: 1, text: "hôm nay cũng slay", text_color: "#514368", type: "static_content" } },
            { overlay_id: "caption:oach_xa_lach", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🥬", type: "emoji" }, max_lines: 1, text: "oách xà lách", text_color: "#FFFFFF", type: "static_content" } }
          ]
        }
      ])
    });

    // 8. Giao diện Camera mới + Photobooth + Viewfinder + Looks (chuẩn Two1710)
    Object.assign(obj.entries, {
      photobooth: "true",
      photobooth_enabled: "true",
      photo_booth_enabled: "true",
      photobooth_camera_enabled: "true",
      photobooth_strip_enabled: "true",
      photobooth_button_enabled: "true",
      photobooth_icon_enabled: "true",
      grid_capture_enabled: "true",
      multishot_enabled: "true",
      multi_shot_enabled: "true",
      camera_mode_options: JSON.stringify(["normal", "dual", "photobooth", "video"]),
      camera_modes_list: JSON.stringify(["normal", "dual", "photobooth", "video"]),
      timer_enabled: "true",
      camera_timer: "true",
      camera_timer_enabled: "true",
      self_timer_enabled: "true",
      camera_self_timer_enabled: "true",
      photo_timer_enabled: "true",
      capture_timer_enabled: "true",
      countdown_timer: "true",
      countdown_timer_enabled: "true",
      countdown_enabled: "true",
      camera_countdown_options: JSON.stringify([3, 5, 10]),
      ai_looks: "true",
      ai_looks_enabled: "true",
      camera_controls: "true",
      camera_controls_redesign: "true",
      camera_looks_enabled: "true",
      camera_lut: "true",
      camera_lut_enabled: "true",
      camera_luts: "true",
      camera_luts_enabled: "true",
      camera_mode: "true",
      camera_mode_button: "true",
      camera_mode_button_enabled: "true",
      camera_mode_enabled: "true",
      camera_mode_picker: "true",
      camera_mode_picker_enabled: "true",
      camera_mode_selector: "true",
      camera_mode_selector_enabled: "true",
      camera_modes: "true",
      camera_modes_enabled: "true",
      camera_presets_enabled: "true",
      camera_ultra_wide_enabled: "true",
      camera_viewfinder_controls: "true",
      camera_viewfinder_controls_enabled: "true",
      camera_volume_button_enabled: "true",
      camera_zoom_controls_enabled: "true",
      camera_zoom_enabled: "true",
      layout_picker_enabled: "true",
      locket_looks: "true",
      locket_looks_enabled: "true",
      looks: "true",
      looks_enabled: "true",
      viewfinder_controls: "true",
      viewfinder_controls_enabled: "true",
      viewfinder_redesign: "true",
      viewfinder_redesign_enabled: "true",
      zoom_controls: "true",
      zoom_controls_enabled: "true",
      zoom_selector_enabled: "true",
      camera_styles_enabled: "true",
      camera_style_filters: "true",
      style_filters: "true",
      style_filters_enabled: "true",
      camera_theme_enabled: "true",
      gold_camera_themes: "true",
      camera_filter_palette: "true",
      camera_filter_palette_enabled: "true",
      overlay_picker_enabled: "true",
      presets_enabled: "true"
    });

    try {
      var g = JSON.parse(obj.entries.feature_gates || "{}");
      var go = JSON.parse(obj.entries.feature_gates_override || "{}");
      [
        "ai_looks", "aspect_ratio", "aspect_ratio_picker", "beauty_filter", "beauty_filters",
        "camera_color_filter", "camera_color_filters", "camera_controls", "camera_controls_redesign",
        "camera_controls_v2", "camera_filter", "camera_filter_palette", "camera_filter_sheet",
        "camera_filters", "camera_looks", "camera_lut", "camera_luts", "camera_mode",
        "camera_mode_button", "camera_mode_picker", "camera_mode_selector", "camera_mode_toggle",
        "camera_modes", "camera_modes_picker", "camera_presets", "camera_style_filter",
        "camera_style_filters", "camera_timer", "camera_ultra_wide", "camera_viewfinder_controls",
        "camera_zoom", "countdown", "countdown_timer", "custom_looks", "direct_message_camera_reply",
        "face_filter", "face_filters", "grid_capture", "history_activity_reply", "history_photo_reply",
        "layout_picker", "locket_looks", "looks", "moment_photo_reply", "overlay_navigator",
        "overlay_navigator_enabled", "overlay_picker", "overlay_picker_enabled", "overlays",
        "photo_booth", "photo_reply", "photobooth", "photobooth_button", "photobooth_camera",
        "photobooth_icon", "photobooth_mode", "photobooth_strip", "presets", "reply_moment_photo",
        "reply_moment_with_photo", "self_timer", "style_filter", "style_filters", "timer",
        "viewfinder_controls", "viewfinder_redesign", "zoom", "zoom_controls", "zoom_selector"
      ].forEach(function (k) { g[k] = "enabled"; go[k] = "enabled"; });
      obj.entries.feature_gates = JSON.stringify(g);
      obj.entries.feature_gates_override = JSON.stringify(go);
    } catch (e) {}

    try {
      var cam = JSON.parse(obj.entries.camera || "{}");
      var add = {
        ultra_wide: true, ultraWide: true, telephoto: true, lanczos: true, srgb: true,
        flash_button: true, flashButton: true, volume_button: true, volumeButton: true,
        filters: true, looks: true, camera_filter: true, timer: true, self_timer: true, countdown_timer: true
      };
      Object.keys(add).forEach(function (k) { if (!(k in cam)) cam[k] = add[k]; });
      obj.entries.camera = JSON.stringify(cam);
    } catch (e) {}

    // 9. Nạp 2 khung Game Night & Snoopy
    try {
      var MY_FRAMES = [
        {
          id: "ptb_game_4",
          vi: "Game Night",
          en: "Game Night",
          img: "https://cdn.upanhlaylink.com/i/mqGh4fWZ.png",
          c1: "#FF6FA5",
          c2: "#FFD1E3"
        },
        {
          id: "ptb_snoopy_2",
          vi: "Snoopy Lãng Mạn",
          en: "Snoopy",
          img: "https://cdn.upanhlaylink.com/i/aza54vjy.png",
          c1: "#82B9DC",
          c2: "#DDEFFC"
        }
      ];

      var cfgM = JSON.parse(obj.entries.camera_filter_config || "{}");
      cfgM.remote_filters = cfgM.remote_filters || [];
      cfgM.picker_filters = cfgM.picker_filters || [];
      cfgM.sheet_filters = cfgM.sheet_filters || [];

      MY_FRAMES.forEach(function (m) {
        var entry = {
          uid: m.id,
          id: m.id,
          name: m.vi,
          title: { en: m.en, vi: m.vi },
          category: m.id === "ptb_game_4" ? "PhotoBooth 4 ảnh 📸" : "Hai Đứa Một Khung 💕",
          prompt: m.en,
          style: "cutout",
          overlay: true,
          imageUrl: m.img,
          iconUrl: m.img,
          overlayImageUrl: m.img,
          overlayImageURL: m.img,
          tintColor: m.c2,
          colors: [m.c1, m.c2],
          captureButtonColors: [m.c1, m.c2],
          icon: {
            url: m.img,
            iconUrl: m.img,
            remoteImage: m.img,
            sfSymbol: "heart.fill",
            symbol: "heart.fill",
            emoji: ""
          },
          outputUrl: null,
          badge: "NEW",
          is_ai: false,
          filterType: "cutout",
          type: "normal",
          filter_type: "normal",
          is_photobooth: false,
          photobooth_template_id: null,
          productUrl: null,
          textColor: "#FFFFFF",
          referenceImages: [],
          scale: 100,
          offset_x: 0,
          offset_y: 0
        };
        cfgM.remote_filters = cfgM.remote_filters.filter(function (f) { return f.uid !== m.id; });
        cfgM.remote_filters.push(entry);
        if (cfgM.picker_filters.indexOf(m.id) < 0) cfgM.picker_filters.unshift(m.id);
      });

      var groups = [
        {
          id: "group_photobooth",
          title: { en: "PhotoBooth 4 ảnh 📸", vi: "PhotoBooth 4 ảnh 📸" },
          filter_ids: ["ptb_game_4"],
          filterIds: ["ptb_game_4"]
        },
        {
          id: "group_photobooth_2",
          title: { en: "Hai Đứa Một Khung 💕", vi: "Hai Đứa Một Khung 💕" },
          filter_ids: ["ptb_snoopy_2"],
          filterIds: ["ptb_snoopy_2"]
        }
      ];

      cfgM.sheet_filters = groups.concat(cfgM.sheet_filters.filter(function (g) {
        var title = g && g.title;
        var vi = typeof title === "string" ? title : title && title.vi;
        var en = typeof title === "object" && title ? title.en : "";
        return g &&
          g.id !== "group_photobooth" &&
          g.id !== "group_photobooth_2" &&
          vi !== "PhotoBooth 4 ảnh 📸" &&
          en !== "PhotoBooth 4 ảnh 📸" &&
          vi !== "Hai Đứa Một Khung 💕" &&
          en !== "Hai Đứa Một Khung 💕";
      }));

      obj.entries.camera_filter_config = JSON.stringify(cfgM);
    } catch (e) {}
  }

  $done({ body: JSON.stringify(obj) });
}
