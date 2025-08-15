const cardsInfo = [
    {
        cardId: 'hero',
        class: 'portraint-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
    {
        cardId: 'thumbnail',
        class: 'portraint-card-1',
        color: '#FEC351',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/6iUyIgvZ9MiYvVAuOVlZ0Q/d1c776d37fe58f503d37a65dcf3f6a2f/Thumbnail_-_Image_-_Landscape.jpg?w=980&fm=jpg&q=100',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/6dtAi4XAkX630cXhx2oqWP/c73e6dc973736e65651af14892d47f35/Thumbnail_-_Image_-_Portrait-new.jpg?w=980&fm=jpg&q=100',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/36k3AWOLEPudvrwwJZAD1X/198f0de37243bd60a04d5a712a0ceaf0/Thumbnail_-_Video_-_Landscape_-_Big-NEW.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5aPyBNQQ3mGEpUwoYagcWF/3fd91496cde7c0310f098657e02a6dbb/Thumbnail_-_Video_-_Portrait_-_Big-NEW.mp4',
    },
    {
        cardId: 'thumb',
        class: 'portraint-card-2',
        color: '#2B2A26',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/29xslsqyfXjFnG30VaNtuJ/ebc39fc8d27de416b4cdcbe85677201c/thumb_1920x1080.jpg?w=980&fm=jpg&q=100',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4GE4ITTfxzYeo96j4bEM4D/dff38a2f39b5e258283f5cd189ef4ced/thumb_768x1014.jpg?w=980&fm=jpg&q=100',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/E2YF5ynMeNPFP2OaUo5jj/1a785d6f7b5f239ec0b5a709f3155503/thumb_1920x1080.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/26uImHBq6DYiYVgKFjFIHA/ffd6bce52ad4dcaf568ab69f735a118c/thumb_768x1014.mp4',
    },
    {
        cardId: 'StarAtlas',
        class: 'portraint-card-2',
        color: '#18235D',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/7tU90ZsfGsa8GNplsv5Xlg/7aa4434ea99f1b5da3e34fe27841b7f9/StarAtlas-Thumbnail_-_Image_-_Landscape.jpg?w=980&fm=jpg&q=100',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/2jZlfjmnEIKYhtz05sT9Ga/4917d1954b7302a5c0bfc7f26e29cc32/StarAtlas-Thumbnail_-_Image_-_Portrait.jpg?w=980&fm=jpg&q=100',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/3ydqPS1XpMKresvwz7m1mh/142236bf4d384840657b728ade426907/Star_Atlas_Hero_Landscape.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/7ui91RdpMN0urk0Pd6E53a/3a3917377ded83ac40008376b7dd2565/Star_Atlas_Hero_Portrait.mp4',
    },
    {
        cardId: 'hero1',
        class: 'landscape-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
    {
        cardId: 'thumbnail1',
        class: 'landscape-card-1',
        color: '#FEC351',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/6iUyIgvZ9MiYvVAuOVlZ0Q/d1c776d37fe58f503d37a65dcf3f6a2f/Thumbnail_-_Image_-_Landscape.jpg?w=980&fm=jpg&q=100',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/6dtAi4XAkX630cXhx2oqWP/c73e6dc973736e65651af14892d47f35/Thumbnail_-_Image_-_Portrait-new.jpg?w=980&fm=jpg&q=100',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/36k3AWOLEPudvrwwJZAD1X/198f0de37243bd60a04d5a712a0ceaf0/Thumbnail_-_Video_-_Landscape_-_Big-NEW.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5aPyBNQQ3mGEpUwoYagcWF/3fd91496cde7c0310f098657e02a6dbb/Thumbnail_-_Video_-_Portrait_-_Big-NEW.mp4',
    },
    {
        cardId: 'thumb1',
        class: 'landscape-card-2',
        color: '#2B2A26',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/29xslsqyfXjFnG30VaNtuJ/ebc39fc8d27de416b4cdcbe85677201c/thumb_1920x1080.jpg?w=980&fm=jpg&q=100',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4GE4ITTfxzYeo96j4bEM4D/dff38a2f39b5e258283f5cd189ef4ced/thumb_768x1014.jpg?w=980&fm=jpg&q=100',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/E2YF5ynMeNPFP2OaUo5jj/1a785d6f7b5f239ec0b5a709f3155503/thumb_1920x1080.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/26uImHBq6DYiYVgKFjFIHA/ffd6bce52ad4dcaf568ab69f735a118c/thumb_768x1014.mp4',
    },
    {
        cardId: 'StarAtlas1',
        class: 'landscape-card-2',
        color: '#18235D',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/7tU90ZsfGsa8GNplsv5Xlg/7aa4434ea99f1b5da3e34fe27841b7f9/StarAtlas-Thumbnail_-_Image_-_Landscape.jpg?w=980&fm=jpg&q=100',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/2jZlfjmnEIKYhtz05sT9Ga/4917d1954b7302a5c0bfc7f26e29cc32/StarAtlas-Thumbnail_-_Image_-_Portrait.jpg?w=980&fm=jpg&q=100',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/3ydqPS1XpMKresvwz7m1mh/142236bf4d384840657b728ade426907/Star_Atlas_Hero_Landscape.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/7ui91RdpMN0urk0Pd6E53a/3a3917377ded83ac40008376b7dd2565/Star_Atlas_Hero_Portrait.mp4',
    },
    {
        cardId: 'hero',
        class: 'portraint-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
    {
        cardId: 'hero',
        class: 'portraint-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
    {
        cardId: 'hero',
        class: 'portraint-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
    {
        cardId: 'hero',
        class: 'portraint-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
    {
        cardId: 'hero',
        class: 'portraint-card-1',
        color: '#F2F343',
        landscapeImage:
            'https://images.ctfassets.net/9uhkiji6mhey/4Ibhwnmf9FwaaBTc61kdFB/60369e2d237258c4707d83441fe1063b/00_Hero_Horizontal_Still.png?w=980&fm=jpg',
        portraitImage:
            'https://images.ctfassets.net/9uhkiji6mhey/70vbQtbshaATNcGiQIZiEg/782ad1363fb6148d29df505b3dd35464/Hero_Vertical_Still.png?w=980&fm=jpg',
        hasVideo: true,
        landscapeVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/vxyDcEgmNIUoD8T1B8wsU/086f628eca3942c9663182ce56947823/00_Hero_Horizontal.mp4',
        portraitVideo:
            'https://videos.ctfassets.net/9uhkiji6mhey/5eB3HGjhjFCN0yTnUh9oIc/4352225a694698cdaa84b35b7cebc810/00_Hero_Vertical.mp4',
    },
]

export default cardsInfo
