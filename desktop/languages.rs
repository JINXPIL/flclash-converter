// WebView2 can expose a different language from the Windows user profile.
#[tauri::command]
pub fn preferred_languages() -> Vec<String> {
    #[cfg(windows)]
    {
        use windows_sys::Win32::Globalization::{GetUserPreferredUILanguages, MUI_LANGUAGE_NAME};
        let (mut count, mut length) = (0, 0);
        // SAFETY: the first call queries the UTF-16 buffer length. The second
        // receives that many writable code units, including the final NULs.
        unsafe {
            if GetUserPreferredUILanguages(
                MUI_LANGUAGE_NAME,
                &mut count,
                std::ptr::null_mut(),
                &mut length,
            ) == 0
                || !(2..=65536).contains(&length)
            {
                return Vec::new();
            }
            let mut buffer = vec![0u16; length as usize];
            if GetUserPreferredUILanguages(
                MUI_LANGUAGE_NAME,
                &mut count,
                buffer.as_mut_ptr(),
                &mut length,
            ) == 0
            {
                return Vec::new();
            }
            buffer
                .split(|c| *c == 0)
                .take_while(|part| !part.is_empty())
                .filter_map(|part| String::from_utf16(part).ok())
                .collect()
        }
    }
    #[cfg(not(windows))]
    Vec::new()
}

#[cfg(all(test, windows))]
mod tests {
    #[test]
    fn reads_profile() {
        let tags = super::preferred_languages();
        assert!(!tags.is_empty());
        assert!(tags.iter().all(|tag| !tag.contains('\0')));
    }
}
