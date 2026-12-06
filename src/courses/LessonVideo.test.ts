import { describe, expect, it } from 'vitest'
import { lessonVideos, youtubeId } from './LessonVideo'

describe('lecteur vidéo des leçons', () => {
  it('reconnaît les liens YouTube collés par l’école', () => {
    expect(youtubeId('https://www.youtube.com/watch?v=K0HSD_i2DvA&t=12')).toBe('K0HSD_i2DvA')
    expect(youtubeId('https://youtu.be/K0HSD_i2DvA')).toBe('K0HSD_i2DvA')
    expect(youtubeId('https://www.youtube.com/shorts/K0HSD_i2DvA')).toBe('K0HSD_i2DvA')
    expect(youtubeId('https://m.youtube.com/watch?v=K0HSD_i2DvA')).toBe('K0HSD_i2DvA')
    expect(youtubeId('https://vimeo.com/123456')).toBeNull()
    expect(youtubeId('pas un lien')).toBeNull()
  })

  it('liste les vidéos dans l’ordre du texte, sans les emplacements vides ni les doublons', () => {
    const markdown = [
      '::media{id="a" legende="Vidéo de l’école"}',
      '::oeuvre{youtube="1FAj9fJQRZA" titre="Le train" auteur="Lumière" annee="1896"}',
      '::media{id="vide" legende="Rien"}',
      '::media{id="image" legende="Une image"}',
      '::oeuvre{youtube="1FAj9fJQRZA" titre="Le train" auteur="Lumière" annee="1896"}',
    ].join('\n\n')
    const videos = lessonVideos(markdown, {
      a: { url: 'https://youtu.be/K0HSD_i2DvA', credit: 'Un créateur' },
      image: { url: 'https://exemple.com/photo.jpg', credit: '' },
    })
    expect(videos.map((video) => video.key)).toEqual(['a', '1FAj9fJQRZA'])
    expect(videos[0]).toMatchObject({ youtube: 'K0HSD_i2DvA', title: 'Vidéo de l’école', credit: 'Un créateur' })
    expect(videos[1].credit).toBe('Lumière · 1896')
  })

  it('une leçon sans vidéo garde la mise en page normale', () => {
    expect(lessonVideos('Texte seul.\n\n::media{id="x" legende="…"}', {})).toEqual([])
  })
})
