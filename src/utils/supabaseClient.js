import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials not found. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
  )
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)

// Resume CRUD operations
export const resumeService = {
  // Save a new resume
  async createResume(resumeData) {
    const { data, error } = await supabase
      .from('resumes')
      .insert([
        {
          data: resumeData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) throw error
    return data[0]
  },

  // Update an existing resume
  async updateResume(id, resumeData) {
    const { data, error } = await supabase
      .from('resumes')
      .update({
        data: resumeData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()

    if (error) throw error
    return data[0]
  },

  // Get a resume by ID
  async getResume(id) {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  // Get all resumes
  async getAllResumes() {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .order('updated_at', { ascending: false })

    if (error) throw error
    return data
  },

  // Delete a resume
  async deleteResume(id) {
    const { error } = await supabase.from('resumes').delete().eq('id', id)

    if (error) throw error
    return true
  },
}
