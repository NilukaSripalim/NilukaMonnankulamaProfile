export interface Social {
  linkedin: string
  github: string
  email: string
  /** Your own CV (e.g. '/Niluka_Monnankulama_CV.pdf' in /public). Leave unset to hide CV links. */
  cv?: string
}

export const social: Social = {
  linkedin: 'https://www.linkedin.com/in/niluka-sripali-monnankulama-076b59b0/',
  github: 'https://github.com/NilukaSripalim',
  email: 'monnankulamans@gmail.com',
}
